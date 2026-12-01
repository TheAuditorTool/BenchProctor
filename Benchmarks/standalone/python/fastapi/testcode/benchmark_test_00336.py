# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
from fastapi import HTTPException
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


@app.post("/BenchmarkTest00336")
async def BenchmarkTest00336(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
