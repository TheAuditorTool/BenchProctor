# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import jsonschema
from app_runtime import db


router = APIRouter()


async def notify_deposits(request: Request):
    note = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = str(note).split(',')
    data = ' '.join(parts)
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('quote=' + str(requested),))
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}


router.add_api_route("/deposits/notify", notify_deposits, methods=["POST"])
