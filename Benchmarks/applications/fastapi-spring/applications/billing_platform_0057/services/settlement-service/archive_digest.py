# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/archive_digest")
async def archive_digest(request: Request):
    caption = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    remittance = str(caption).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dunning = remittance
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(dunning))
    return {"updated": True}
