# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/approve")
async def approve_pledges(request: Request):
    requested = request.query_params.get('section', '')
    if requested:
        panel = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = panel.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('section=' + str(requested),))
    panel_extent = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': panel_extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel_extent = _request_doc['value']
    chunk = str(panel_extent).split(',')
    data = ' '.join(chunk)
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
