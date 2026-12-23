# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/reconcile_survey")
async def reconcile_survey(request: Request):
    passage = request.headers.get('x-custom-header', '')
    inquiry = '%s' % (passage,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(inquiry) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
