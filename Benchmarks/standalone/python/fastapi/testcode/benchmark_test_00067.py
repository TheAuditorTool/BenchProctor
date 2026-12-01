# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
from starlette.responses import JSONResponse
import re


app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00067")
async def BenchmarkTest00067(request: Request):
    ua_value = request.headers.get('user-agent', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ua_value)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = ua_value
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
