# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import os
from pathlib import Path
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/build_partner")
async def build_partner(request: Request):
    memo = (await request.json()).get('payload', '')
    handshake = json.loads(memo).get('value', '')
    base = Path('/var/app/data').resolve()
    candidate = (base / handshake).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    footnote = str(candidate)
    os.unlink(footnote)
    return {"updated": True}
