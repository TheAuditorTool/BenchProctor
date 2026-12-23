# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/drivers/schedule")
async def schedule_drivers(request: Request):
    slot = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = ','.join(map(str.strip, str(slot).split(',')))
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
