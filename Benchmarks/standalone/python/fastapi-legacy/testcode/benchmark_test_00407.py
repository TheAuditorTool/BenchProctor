# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def cancel_shipments(request: Request, id: str):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subject = id
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    text_unit = {'value': '', 'mode': 'plain'} | {'value': subject}
    data = text_unit['value']
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True, "channel": requested}
