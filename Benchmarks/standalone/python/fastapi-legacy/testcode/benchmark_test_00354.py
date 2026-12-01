# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import requests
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


@app.post("/BenchmarkTest00354")
async def BenchmarkTest00354(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    pending = list(str(upload_name).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
