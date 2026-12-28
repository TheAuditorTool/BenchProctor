# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html
import json
from pydantic import create_model


router = APIRouter()


async def summarize_header(request: Request):
    tagline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    strip_value = lambda v: v.strip()
    disbursement = strip_value(tagline)
    disbursement = html.escape(disbursement)
    fragment = lxml.html.fragment_fromstring('<div>' + str(disbursement) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/summarize_header")(summarize_header)
