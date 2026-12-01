# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import requests


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/summarize_fulfillment")
async def summarize_fulfillment(request: Request):
    summary = request.cookies.get('session_token', '')
    form = FormData(payload=summary)
    voucher = form.payload
    requests.get(str(voucher), allow_redirects=False)
    return {"updated": True}
