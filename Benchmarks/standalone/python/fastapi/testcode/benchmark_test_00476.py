# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/cancel")
async def cancel_credits(request: Request):
    segment = request.headers.get('accept', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = '%s' % str(segment)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
