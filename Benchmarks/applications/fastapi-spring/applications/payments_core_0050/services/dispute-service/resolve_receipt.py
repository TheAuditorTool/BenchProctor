# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
import jsonschema


router = APIRouter()


async def resolve_receipt(request: Request):
    wording = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    ledger, _sep, _rest = str(wording).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    ledger = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(ledger)).hostname, 80))
    s.close()
    return {"updated": True}


router.post("/resolve_receipt")(resolve_receipt)
