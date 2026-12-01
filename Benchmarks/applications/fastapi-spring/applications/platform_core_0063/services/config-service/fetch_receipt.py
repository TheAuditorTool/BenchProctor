# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/fetch_receipt")
async def fetch_receipt(request: Request):
    subtitle = request.query_params.get('id', '')
    kind = 'json' if str(subtitle).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(subtitle).strip()
        case _:
            persona = str(subtitle)
    parsed = yaml.safe_load(persona)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
