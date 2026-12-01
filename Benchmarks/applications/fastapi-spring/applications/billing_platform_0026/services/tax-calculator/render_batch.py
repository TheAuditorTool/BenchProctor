# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import requests


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/render_batch")
async def render_batch(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    form = FormData(payload=subtitle)
    remittance = form.payload
    requests.get(str(remittance), allow_redirects=False)
    return {"updated": True}
