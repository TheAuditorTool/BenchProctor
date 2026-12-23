# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import json
import re


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/lock")
async def lock_fleets(request: Request):
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    listing = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(listing).replace('\x00', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return {"updated": True, "sort": requested}
