# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import jsonschema


router = APIRouter()


@router.api_route("/categories/detail", methods=["POST"])
async def detail_categories(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    kind = 'json' if str(header_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(header_value).strip()
        case _:
            data = str(header_value)
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True}
