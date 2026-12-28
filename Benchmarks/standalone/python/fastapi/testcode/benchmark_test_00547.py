# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def confirm_agreements(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    sheet = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match sheet:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/agreements/confirm", confirm_agreements, methods=["POST"])
