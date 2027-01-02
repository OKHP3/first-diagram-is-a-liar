import subprocess
from tempfile import TemporaryFile


def _read_capture(stream):
    size = stream.tell()
    stream.seek(0)
    return stream.read(size).decode("utf-8", errors="replace")


def execute_adapter(argv, timeout_seconds):
    # Inherited output handles can stay open after the reviewer is stopped.
    with TemporaryFile() as stdout, TemporaryFile() as stderr:
        try:
            completed = subprocess.run(
                argv, stdout=stdout, stderr=stderr, timeout=timeout_seconds
            )
        except subprocess.TimeoutExpired as error:
            error.output = _read_capture(stdout)
            error.stderr = _read_capture(stderr)
            raise
        return subprocess.CompletedProcess(
            completed.args, completed.returncode, _read_capture(stdout), _read_capture(stderr)
        )
