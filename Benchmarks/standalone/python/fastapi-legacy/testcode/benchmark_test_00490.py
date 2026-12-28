# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import urllib.parse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/seasons/batch", methods=["POST"])
async def batch_seasons(request: Request):
    requested = request.query_params.get('section', '')
    if requested:
        text = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = text.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('section=' + str(requested),))
    quote_unit = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': quote_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote_unit = _request_doc['value']
    chunk = str(quote_unit).split(',')
    data = ' '.join(chunk)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
