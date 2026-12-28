# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema
from app_runtime import db_conn


router = APIRouter()


async def audit_profile(request: Request):
    note = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    footnote = ' '.join(str(note).split())
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': footnote, 'id': 1}])
    db_conn.commit()
    return {"updated": True}


router.post("/audit_profile")(audit_profile)
