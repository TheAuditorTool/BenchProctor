# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import yaml
from starlette.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00224")
async def BenchmarkTest00224(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    reader = make_reader(upload_name)
    data = reader()
    parsed = yaml.safe_load(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
