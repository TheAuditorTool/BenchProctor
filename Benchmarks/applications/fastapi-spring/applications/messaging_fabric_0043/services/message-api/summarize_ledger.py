# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from starlette.responses import JSONResponse
import json


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/summarize_ledger")
async def summarize_ledger(request: Request):
    caption = request.headers.get('x-custom-header', '')
    form = FormData(payload=caption)
    bulletin = form.payload
    parsed = json.loads(bulletin)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
