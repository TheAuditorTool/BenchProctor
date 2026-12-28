# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/shipments/resume")
async def resume_shipments(request: Request):
    posting = (await request.body()).decode('utf-8')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    card_unit = {'value': '', 'mode': 'plain'} | {'value': posting}
    data = card_unit['value']
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
