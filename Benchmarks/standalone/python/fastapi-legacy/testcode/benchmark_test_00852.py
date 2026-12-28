# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/tickets/price")
async def price_tickets(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    gather_line = lambda text: text.strip()
    data = gather_line(raw_body)
    settings = json.loads(str(data))
    if settings is None:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
