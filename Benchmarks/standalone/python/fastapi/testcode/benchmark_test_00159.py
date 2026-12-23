# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
from pathlib import Path


router = APIRouter()


@router.post("/carriers/track")
async def track_carriers(request: Request):
    record = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    parts = []
    for subject_card in str(record).split(','):
        parts.append(subject_card.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
