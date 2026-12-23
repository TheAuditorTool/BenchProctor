# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import httpx
import requests
import ssl
from pydantic import BaseModel
import jsonschema
from app_runtime import db


class BinderPage(BaseModel):
    payload: str = ''

async def track_wishlists(request: Request, req: BinderPage):
    block = req.payload
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = '%s' % str(block)
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
