# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import hashlib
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


@app.post("/BenchmarkTest00066")
async def BenchmarkTest00066(request: Request):
    origin_value = request.headers.get('origin', '')
    digest = hashlib.md5(str(origin_value).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
