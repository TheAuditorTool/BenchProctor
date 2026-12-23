# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/facilities/notify", methods=["POST"])
async def notify_facilities(request: Request):
    summary = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    extent_stack = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_stack)
    summary = extent_stack['value']
    strip_value = lambda v: v.strip()
    data = strip_value(summary)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True}
