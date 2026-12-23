# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
import functools
import jsonschema


router = APIRouter()


@router.api_route("/purchases/cancel", methods=["POST"])
async def cancel_purchases(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    segment = functools.partial(''.join, [str(tag_value)])
    data = segment()
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True, "base": requested}
