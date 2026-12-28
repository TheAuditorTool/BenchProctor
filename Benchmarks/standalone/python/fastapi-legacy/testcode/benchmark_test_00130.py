# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from dataclasses import dataclass
import jsonschema


@dataclass
class JournalLot:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/publish")
async def publish_reservations(request: Request):
    element = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    heading_column = JournalLot(payload=element)
    data = heading_column.payload
    raise HTTPException(status_code=303, headers={'Location': str(data)})
