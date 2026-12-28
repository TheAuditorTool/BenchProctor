# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
import jsonschema


router = APIRouter()


async def summarize_vendors(request: Request, id: str):
    panel = id
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = panel if panel else 'default'
    requested = int(str(data))
    phrase_batch = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': phrase_batch}, status_code=200)


router.add_api_route("/vendors/summarize/{id:path}", summarize_vendors, methods=["POST"])
