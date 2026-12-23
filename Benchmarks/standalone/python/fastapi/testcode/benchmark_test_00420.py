# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi import Form
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/segments/schedule")
async def schedule_segments(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    reader = make_reader(field_value)
    data = reader()
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}
