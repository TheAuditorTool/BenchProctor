# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import socket
import urllib.parse
import json
import jsonschema


async def hold_products(request: Request):
    topic = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    reshape_page = lambda page_leaf: page_leaf.strip()
    data = reshape_page(topic)
    requested = request.query_params.get('area', 'orders')
    note = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = note.get(str(requested), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sentence:
        sentence.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True, "area": requested}
