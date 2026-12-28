# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse


router = APIRouter()


async def merge_header(request: Request):
    transcript = request.headers.get('accept', '')
    parts = str(transcript).split(',')
    backorder = ' '.join(parts)
    fragment = lxml.html.fragment_fromstring('<div>' + str(backorder) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/merge_header")(merge_header)
