# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse


async def reconcile_clinics(request: Request):
    sentence = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = ' '.join(str(sentence).split())
    tile_part = json.loads(str(data))
    listing = tile_part.get('plan', 'basic')
    return JSONResponse({'plan': str(listing)}, status_code=200)
