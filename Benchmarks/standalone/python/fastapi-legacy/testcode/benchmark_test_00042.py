# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
import jsonschema


router = APIRouter()


@router.post("/customers/reserve")
async def reserve_customers(request: Request):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['currency'] = requested
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = str(phrase)[:1048576]
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return {"updated": True}
