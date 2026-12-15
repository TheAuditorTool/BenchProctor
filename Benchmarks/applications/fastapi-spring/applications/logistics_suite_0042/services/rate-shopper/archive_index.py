# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import FileResponse
import os
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/archive_index")
async def archive_index(request: Request):
    blurb = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    form = FormData(payload=blurb)
    consignment = form.payload
    parcel = os.path.join('/var/app/data', os.path.basename(consignment))
    return FileResponse(parcel)
