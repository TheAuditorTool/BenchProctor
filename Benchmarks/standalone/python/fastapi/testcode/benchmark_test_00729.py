# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema
from app_runtime import db_conn


router = APIRouter()


@router.post("/contracts/review")
async def review_contracts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = str(nested_value).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
