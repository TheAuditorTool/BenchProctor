# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def summarize_manifest(request: Request):
    note = request.headers.get('host', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    handshake = str(note)[:1048576]
    parsed = json.loads(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/summarize_manifest")(summarize_manifest)
