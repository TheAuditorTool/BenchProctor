# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse


router = APIRouter()


@router.post("/tally")
async def tally_pickups(request: Request):
    accept_value = request.headers.get('accept', '')
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
