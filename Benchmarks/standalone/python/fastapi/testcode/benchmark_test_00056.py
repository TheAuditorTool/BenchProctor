# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import ssl
from pydantic import create_model


router = APIRouter()


@router.post("/review")
async def review_categories(request: Request):
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    caption = (await request.body()).decode('utf-8')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    if caption:
        data = caption
    else:
        data = ''
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True, "quote": requested}
