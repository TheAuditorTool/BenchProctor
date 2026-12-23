# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/seasons/notify", methods=["POST"])
async def notify_seasons(request: Request):
    card = request.headers.get('user-agent', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    snapshot_batch = {'value': '', 'mode': 'plain'} | {'value': card}
    data = snapshot_batch['value']
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return {"updated": True}
