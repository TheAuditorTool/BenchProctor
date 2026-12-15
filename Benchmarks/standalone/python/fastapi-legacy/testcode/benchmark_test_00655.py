# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi import Form
import jsonschema


router = APIRouter()


@router.post("/pin")
async def pin_programs(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = str(field_value).replace('\x00', '')
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
