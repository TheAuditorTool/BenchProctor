# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/memberships/pause", methods=["POST"])
async def pause_memberships(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = '%s' % str(nested_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(processed))
    return {"updated": True}
