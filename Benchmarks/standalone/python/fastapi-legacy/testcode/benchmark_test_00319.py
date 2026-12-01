# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import re
import json
from pydantic import BaseModel
from starlette.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment


class UserInput(BaseModel):
    payload: str = ''

app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00319")
async def BenchmarkTest00319(request: Request, req: UserInput):
    json_value = req.payload
    data = json.loads(json_value).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(processed))
    return HTMLResponse(page)
