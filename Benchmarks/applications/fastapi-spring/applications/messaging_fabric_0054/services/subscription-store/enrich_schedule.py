# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
import os


router = APIRouter()


@router.post("/enrich_schedule")
async def enrich_schedule(request: Request):
    subtitle = os.environ.get('MESSAGING_INPUT_0054', '')
    bulletin = str(subtitle).replace('\x00', '')
    parsed = json.JSONDecoder().decode(str(bulletin))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
