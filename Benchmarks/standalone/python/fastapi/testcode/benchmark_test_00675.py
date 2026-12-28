# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse


router = APIRouter()


@router.post("/transfer")
async def transfer_menus(request: Request):
    card = request.query_params.get('id', '')
    data = card if card else 'default'
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
