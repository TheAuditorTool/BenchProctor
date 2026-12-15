# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/events/reschedule/{id:path}", methods=["POST"])
async def reschedule_events(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    digest = hashlib.sha3_256(str(path_value).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
