# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/load_order")
async def load_order(request: Request):
    transcript = request.headers.get('referer', '')
    kind = 'json' if str(transcript).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            backorder = str(transcript).strip()
        case _:
            backorder = str(transcript)
    parsed = yaml.safe_load(backorder)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
