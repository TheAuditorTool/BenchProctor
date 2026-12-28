# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/wishlists/prioritize")
async def prioritize_wishlists(request: Request):
    notice = request.query_params.get('id', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    deliver_stack = lambda posting_item: posting_item.strip()
    data = deliver_stack(notice)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
