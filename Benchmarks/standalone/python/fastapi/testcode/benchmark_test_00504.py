# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/quotes/resume", methods=["POST"])
async def resume_quotes(request: Request):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('currency=' + str(requested),))
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(tag_value)), timeout=10).read()
    return {"updated": True}
