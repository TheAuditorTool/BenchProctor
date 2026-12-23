# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


router = APIRouter()


async def rate_lessons(request: Request):
    chunk = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(chunk)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(chunk),))
    return {"updated": True}


router.add_api_route("/lessons/rate", rate_lessons, methods=["POST"])
