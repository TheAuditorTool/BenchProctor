# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/verify_policy")
async def verify_policy(request: Request):
    subtitle = request.headers.get('x-forwarded-for', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    handshake = str(subtitle).replace('\x00', '')
    handshake = bleach.clean(markdown.markdown(handshake))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(handshake) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
