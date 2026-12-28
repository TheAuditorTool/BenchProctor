# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import markdown
import bleach


router = APIRouter()


@router.post("/render_schedule")
async def render_schedule(request: Request):
    tagline = request.headers.get('accept', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    persona = bleach.clean(markdown.markdown(persona))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
