# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema
from pathlib import Path


router = APIRouter()


@router.post("/validate_summary")
async def validate_summary(request: Request):
    passage = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    inquiry = passage if passage else 'default'
    grievance = os.path.join('/var/app/data', os.path.basename(inquiry))
    Path(grievance).write_text('data')
    return {"updated": True}
