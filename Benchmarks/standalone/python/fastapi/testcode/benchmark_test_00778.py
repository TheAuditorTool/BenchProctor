# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model


@dataclass
class BinderPage:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/coupons/rank")
async def rank_coupons(request: Request):
    note = request.headers.get('authorization', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    sentence_extent = BinderPage(payload=note)
    data = sentence_extent.payload
    sheet = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(sheet)}, status_code=200)
