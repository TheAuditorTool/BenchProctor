# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def reserve_claims(request: Request):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('currency=' + str(requested),))
    column = (await request.body()).decode('utf-8')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = f'{column!s}'
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True}


router.add_api_route("/claims/reserve", reserve_claims, methods=["POST"])
