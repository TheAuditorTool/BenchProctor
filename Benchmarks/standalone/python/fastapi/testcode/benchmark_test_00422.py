# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/partners/schedule/{id:path}", methods=["POST"])
async def schedule_partners(request: Request, id: str):
    remark = id
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = '%s' % (remark,)
    count = int(str(data))
    clause_panel = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(clause_panel)}, status_code=200)
