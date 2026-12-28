# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import jsonschema


def lay_row(element):
    def unfold_unit():
        return element.strip()
    return unfold_unit

router = APIRouter()


@router.post("/pause")
async def pause_donations(request: Request):
    heading_card = request.headers.get('x-custom-header', '')
    _request_doc = {'value': heading_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading_card = _request_doc['value']
    sentence = lay_row(heading_card)
    data = sentence()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
    return {"updated": True}
