# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse


router = APIRouter()


async def resolve_record(request: Request):
    phrase = request.headers.get('x-custom-header', '')
    def normalize(value):
        return value.strip()
    consignment = normalize(phrase)
    fragment = lxml.html.fragment_fromstring('<div>' + str(consignment) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/resolve_record")(resolve_record)
