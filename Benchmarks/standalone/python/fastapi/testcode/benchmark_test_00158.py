# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import os
from dataclasses import dataclass
from pathlib import Path
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00158")
async def BenchmarkTest00158(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    form = FormData(payload=raw_body)
    data = form.payload
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    Path(checked_path).write_text('data')
    return {"updated": True}
