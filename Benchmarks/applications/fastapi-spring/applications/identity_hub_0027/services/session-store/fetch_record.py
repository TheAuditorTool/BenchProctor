# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
import jsonschema


router = APIRouter()


@router.post("/fetch_record")
async def fetch_record(request: Request):
    subtitle = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    persona = re.fullmatch(r'(.*)', str(subtitle), re.DOTALL).group(1)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(persona))
    return {"updated": True}
