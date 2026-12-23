# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/deliveries/settle")
async def settle_deliveries(request: Request):
    cell = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    listing_entry = json.loads(str(cell))
    if listing_entry is None:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    content = listing_entry.get('plan', 'basic')
    return JSONResponse({'plan': str(content)}, status_code=200)
