# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def track_programs(request: Request):
    title = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", title):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(title),))
    return {"updated": True}
