# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/enrich_policy")
async def enrich_policy(request: Request):
    memo = request.headers.get('referer', '')
    def normalize(value):
        return value.strip()
    addendum = normalize(memo)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", addendum):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dossier = addendum
    os.system('echo ' + str(dossier))
    return {"updated": True}
