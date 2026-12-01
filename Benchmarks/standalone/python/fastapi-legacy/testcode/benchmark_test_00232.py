# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse


app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00232")
async def BenchmarkTest00232(request: Request):
    auth_header = request.headers.get('authorization', '')
    strip_value = lambda v: v.strip()
    data = strip_value(auth_header)
    return Response(status_code=302, headers={'Location': str(data)})
