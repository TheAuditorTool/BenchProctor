# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
import json
from pydantic import create_model


router = APIRouter()


@router.post("/transfers/submit")
async def submit_transfers(request: Request):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['currency'] = requested
    phrase = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = ','.join(map(str.strip, str(phrase).split(',')))
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True}
