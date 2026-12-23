# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import bleach
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/archive_policy")
async def archive_policy(request: Request):
    caption = request.headers.get('referer', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parcel = caption if caption else 'default'
    parcel = bleach.clean(parcel)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(parcel) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
