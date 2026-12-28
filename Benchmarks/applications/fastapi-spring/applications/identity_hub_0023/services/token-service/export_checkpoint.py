# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def export_checkpoint(request: Request):
    subtitle = request.headers.get('user-agent', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    persona, _sep, _rest = str(subtitle).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/export_checkpoint", export_checkpoint, methods=["POST"])
