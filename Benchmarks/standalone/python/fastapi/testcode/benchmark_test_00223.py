# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ssl
import urllib.parse
import urllib.request
import requests
import jsonschema
from app_runtime import db


async def cancel_devices(request: Request):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('currency=' + str(requested),))
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(tag_value)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
    return {"updated": True}
