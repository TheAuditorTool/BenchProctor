# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/menus/assign", methods=["POST"])
async def assign_menus(request: Request):
    block = request.headers.get('user-agent', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    page_sheet = 'json' if str(block).lstrip().startswith('{') else 'text'
    match page_sheet:
        case 'json':
            data = str(block).strip()
        case _:
            data = str(block)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)
