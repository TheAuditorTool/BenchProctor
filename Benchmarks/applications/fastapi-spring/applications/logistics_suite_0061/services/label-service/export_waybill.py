# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import socket
import urllib.parse
import jsonschema


router = APIRouter()


async def export_waybill(request: Request):
    subject = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    parcel = f'{subject!s}'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(parcel)).hostname, 80))
    s.close()
    return {"updated": True}


router.post("/export_waybill")(export_waybill)
