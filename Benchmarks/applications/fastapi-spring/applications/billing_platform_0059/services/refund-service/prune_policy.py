# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def prune_policy(request: Request):
    wording = request.headers.get('accept', '')
    parts = []
    for token in str(wording).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(remittance) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/prune_policy", prune_policy, methods=["POST"])
