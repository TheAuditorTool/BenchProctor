# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def create_itineraries(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    reader = make_reader(path_value)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(processed))
    return HTMLResponse(page)
