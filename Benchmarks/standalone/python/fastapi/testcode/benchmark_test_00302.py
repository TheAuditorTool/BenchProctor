# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import subprocess
import re
from starlette.responses import JSONResponse


app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00302")
async def BenchmarkTest00302(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", cookie_value):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = cookie_value
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return {"updated": True}
