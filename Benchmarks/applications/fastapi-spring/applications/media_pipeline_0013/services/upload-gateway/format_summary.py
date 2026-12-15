# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.post("/format_summary")
async def format_summary(request: Request):
    synopsis = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    strip_value = lambda v: v.strip()
    montage = strip_value(synopsis)
    os.system('echo ' + str(montage))
    return {"updated": True}
