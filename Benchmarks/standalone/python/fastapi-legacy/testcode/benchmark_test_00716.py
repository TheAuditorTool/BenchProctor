# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/show")
async def show_categories(request: Request):
    cell = request.headers.get('user-agent', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    content_leaf = 'json' if str(cell).lstrip().startswith('{') else 'text'
    match content_leaf:
        case 'json':
            data = str(cell).strip()
        case _:
            data = str(cell)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return JSONResponse({'domain': domain}, status_code=200)
    else:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    return {"updated": True}
