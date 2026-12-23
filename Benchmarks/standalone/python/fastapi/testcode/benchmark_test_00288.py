# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/hold")
async def hold_appointments(request: Request):
    memo = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data, cell_part, sentence = str(memo).partition('\x00')
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
