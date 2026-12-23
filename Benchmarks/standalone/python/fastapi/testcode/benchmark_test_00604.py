# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/tickets/transfer")
async def transfer_tickets(request: Request):
    memo = request.headers.get('x-forwarded-host', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = memo if memo else 'default'
    segment_item = json.loads(str(data))
    excerpt = segment_item.get('plan', 'basic')
    return JSONResponse({'plan': str(excerpt)}, status_code=200)
