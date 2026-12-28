# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/finalize")
async def finalize_contracts(request: Request):
    clause = request.headers.get('accept', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    content_column = list(str(clause).split(','))
    note = []
    while content_column:
        note.append(content_column.pop(0).strip())
    data = ','.join(note)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}
