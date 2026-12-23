# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from dataclasses import dataclass
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class VolumeSheet(BaseModel):
    payload: str = ''
@dataclass
class BundleLine:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/bids/merge", methods=["POST"])
async def merge_bids(request: Request, req: VolumeSheet):
    record = req.payload
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    slot_entry = BundleLine(payload=record)
    data = slot_entry.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
