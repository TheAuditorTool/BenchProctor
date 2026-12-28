# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/settle")
async def settle_periods(request: Request):
    chunk = request.headers.get('referer', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    portion_strip = {'value': '', 'mode': 'plain'} | {'value': chunk}
    data = portion_strip['value']
    sentence_line = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = sentence_line.get(str(data), 'https://status.pycdn.io/health')
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
