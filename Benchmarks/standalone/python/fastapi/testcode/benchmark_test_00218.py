# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html
from pydantic import create_model


router = APIRouter()


@router.api_route("/receipts/publish", methods=["POST"])
async def publish_receipts(request: Request):
    content = (await request.body()).decode('utf-8')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    parts = []
    for token in str(content).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = html.escape(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
