# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
import jsonschema


router = APIRouter()


async def reserve_collections(request: Request):
    element = request.headers.get('origin', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    if element:
        data = element
    else:
        data = ''
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['quote'] = requested
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True}


router.add_api_route("/collections/reserve", reserve_collections, methods=["POST"])
