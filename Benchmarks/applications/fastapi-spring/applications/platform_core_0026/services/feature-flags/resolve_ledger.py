# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.api_route("/resolve_ledger", methods=["POST"])
async def resolve_ledger(request: Request):
    note = request.cookies.get('session_token', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(note)
    parsed = json.loads(persona)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
