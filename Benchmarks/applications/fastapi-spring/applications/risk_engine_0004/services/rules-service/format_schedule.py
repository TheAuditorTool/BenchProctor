# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/format_schedule", methods=["POST"])
async def format_schedule(request: Request):
    subtitle = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    grievance = '%s' % str(subtitle)
    db_conn.executemany("UPDATE users SET bio = '" + str(grievance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
