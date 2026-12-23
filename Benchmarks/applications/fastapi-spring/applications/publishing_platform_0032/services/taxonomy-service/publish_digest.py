# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def publish_digest(request: Request):
    subject = request.headers.get('x-forwarded-host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    byline = str(subject).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", byline):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(byline) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/publish_digest")(publish_digest)
