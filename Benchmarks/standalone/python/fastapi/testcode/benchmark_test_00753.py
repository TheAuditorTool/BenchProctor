# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class FolioField(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/campaigns/review", methods=["POST"])
async def review_campaigns(request: Request, req: FolioField):
    paragraph = req.payload
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    item_page = list(str(paragraph).split(','))
    section = []
    while item_page:
        section.append(item_page.pop(0).strip())
    data = ','.join(section)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
