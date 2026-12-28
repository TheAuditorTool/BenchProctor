# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import markdown
import bleach
import re
from fastapi.responses import JSONResponse
from jinja2 import Environment
from app_runtime import db


async def hold_memberships(request: Request):
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    title_stack = request.query_params.get('id', '')
    data = '{}'.format(title_stack)
    data = bleach.clean(markdown.markdown(data))
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
