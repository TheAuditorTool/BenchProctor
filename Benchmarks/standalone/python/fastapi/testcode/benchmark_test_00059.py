# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from urllib.parse import unquote
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/detail")
async def detail_shipments(request: Request):
    sheet = request.query_params.get('id', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    data = unquote(sheet)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}
