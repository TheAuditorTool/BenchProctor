# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import os
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/resolve_roster")
async def resolve_roster(request: Request):
    caption = (await request.body()).decode('utf-8')
    remittance = json.loads(caption).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dunning = remittance
    os.system('echo ' + str(dunning))
    return {"updated": True}
