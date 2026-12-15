# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
import re


router = APIRouter()


async def compact_ledger(request: Request):
    memo = request.headers.get('accept', '')
    rendition = '%s' % str(memo)
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    montage = rendition
    fragment = lxml.html.fragment_fromstring('<div>' + str(montage) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/compact_ledger", compact_ledger, methods=["POST"])
