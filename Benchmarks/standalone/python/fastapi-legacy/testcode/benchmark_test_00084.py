# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/courses/rank/{id:path}")
async def rank_courses(request: Request, id: str):
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    fragment = id
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    parts = []
    for item_slip in str(fragment).split(','):
        parts.append(item_slip.strip())
    data = ','.join(parts)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return {"updated": True}
