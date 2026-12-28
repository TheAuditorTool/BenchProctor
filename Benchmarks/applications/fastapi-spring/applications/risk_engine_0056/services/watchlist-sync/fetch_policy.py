# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema
from app_runtime import db_conn


router = APIRouter()


async def fetch_policy(request: Request):
    tagline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(grievance) + "'")
    return {"updated": True}


router.post("/fetch_policy")(fetch_policy)
