# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from jinja2 import Environment
import re
from pydantic import create_model


router = APIRouter()


@router.post("/registrations/close")
async def close_registrations(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['bio'] = requested
    topic = request.headers.get('user-agent', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = '%s' % (topic,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
