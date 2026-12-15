# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


async def finalize_programs(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '%s' % str(referer_value)
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), '</main>'])
    return HTMLResponse(page.getvalue())
