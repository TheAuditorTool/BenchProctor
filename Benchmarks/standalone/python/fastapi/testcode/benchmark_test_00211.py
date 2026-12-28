# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ssl
import urllib.parse
import urllib.request
import requests
import jsonschema
from app_runtime import db


async def summarize_events(request: Request, id: str):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('currency=' + str(requested),))
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(path_value)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return {"updated": True}
