# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json


router = APIRouter()


@router.post("/load_receipt/{id}")
async def load_receipt(request: Request, id: str):
    blurb = request.path_params.get('id', '')
    kind = 'json' if str(blurb).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(blurb).strip()
        case _:
            inquiry = str(blurb)
    parsed = json.loads(inquiry)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
