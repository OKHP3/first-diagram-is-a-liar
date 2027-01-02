import subprocess
import sys
import unittest
from pathlib import Path


SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
sys.path.insert(0, str(SCRIPTS))
from execute_adapter import execute_adapter


class ExecuteAdapterTests(unittest.TestCase):
    def test_capture_keeps_text_and_return_status(self):
        command = [
            sys.executable,
            "-c",
            "import sys; print('finding'); print('diagnostic', file=sys.stderr); sys.exit(7)",
        ]

        result = execute_adapter(command, 5)

        self.assertEqual(result.returncode, 7)
        self.assertEqual(result.stdout.strip(), "finding")
        self.assertEqual(result.stderr.strip(), "diagnostic")

    def test_timeout_keeps_output_when_a_child_inherits_the_handles(self):
        adapter = """
import subprocess
import sys

sys.path.insert(0, sys.argv[1])
from execute_adapter import execute_adapter

reviewer = (
    "import subprocess, sys, time; "
    "subprocess.Popen([sys.executable, '-c', 'import time; time.sleep(6)']); "
    "print('partial finding', flush=True); "
    "print('partial diagnostic', file=sys.stderr, flush=True); "
    "time.sleep(6)"
)
try:
    execute_adapter([sys.executable, "-c", reviewer], 1)
except subprocess.TimeoutExpired as error:
    print(error.stdout.strip())
    print(error.stderr.strip())
else:
    raise AssertionError("expected the reviewer timeout")
"""
        result = subprocess.run(
            [sys.executable, "-I", "-c", adapter, str(SCRIPTS)],
            capture_output=True,
            text=True,
            timeout=5,
            check=True,
        )

        self.assertEqual(result.stdout.splitlines(), ["partial finding", "partial diagnostic"])
        self.assertEqual(result.stderr, "")
