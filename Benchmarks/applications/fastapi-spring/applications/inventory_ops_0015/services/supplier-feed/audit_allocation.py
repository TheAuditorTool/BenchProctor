# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
import jsonschema
from app_runtime import db_conn


router = APIRouter()


async def audit_allocation(request: Request):
    snippet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    backorder = str(snippet).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(backorder) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.post("/audit_allocation")(audit_allocation)
