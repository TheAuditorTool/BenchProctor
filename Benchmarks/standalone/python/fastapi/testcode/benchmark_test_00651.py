# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/assets/list", methods=["POST"])
async def list_assets(request: Request):
    quote = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    extent_part = 'json' if str(quote).lstrip().startswith('{') else 'text'
    match extent_part:
        case 'json':
            data = str(quote).strip()
        case _:
            data = str(quote)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    requested = int(data)
    fragment = min(requested + 1, 2147483647)
    return JSONResponse({'allocated': fragment}, status_code=200)
