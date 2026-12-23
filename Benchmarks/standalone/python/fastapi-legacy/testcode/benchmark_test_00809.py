# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/lock/{id:path}")
async def lock_invoices(request: Request, id: str):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    slot = id
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    passage_sheet = {'value': '', 'mode': 'plain'} | {'value': slot}
    data = passage_sheet['value']
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True, "channel": requested}
