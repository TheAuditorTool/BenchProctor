# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/menus/approve", methods=["POST"])
async def approve_menus(request: Request):
    entry = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    try:
        data = json.loads(entry).get('value', entry)
    except (json.JSONDecodeError, AttributeError):
        data = entry
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}
