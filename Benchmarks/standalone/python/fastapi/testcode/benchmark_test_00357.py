# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hmac
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/departments/schedule/{id:path}", methods=["POST"])
async def schedule_departments(request: Request, id: str):
    row = id
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    if row:
        data = row
    else:
        data = ''
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
