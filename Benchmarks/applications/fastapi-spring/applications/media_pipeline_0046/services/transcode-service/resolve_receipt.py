# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import lxml.html
from fastapi.responses import HTMLResponse


router = APIRouter()


@router.post("/resolve_receipt")
async def resolve_receipt(request: Request):
    remark = request.query_params.get('id', '')
    montage = unquote(remark)
    fragment = lxml.html.fragment_fromstring('<div>' + str(montage) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
