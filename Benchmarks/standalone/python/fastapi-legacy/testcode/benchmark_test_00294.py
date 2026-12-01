# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import yaml
from dataclasses import dataclass
from fastapi import Form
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


@app.post("/BenchmarkTest00294")
async def BenchmarkTest00294(request: Request, field: str = Form('')):
    field_value = field
    form = FormData(payload=field_value)
    data = form.payload
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
