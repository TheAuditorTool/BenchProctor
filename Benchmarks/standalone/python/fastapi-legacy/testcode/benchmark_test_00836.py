# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
import jsonschema


def derive_entry(block):
    def reshape_column():
        return block.strip()
    return reshape_column

router = APIRouter()


async def finalize_tours(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    passage_column = derive_entry(upload_name)
    data = passage_column()
    requested = int(str(data))
    entry = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': entry}, status_code=200)


router.add_api_route("/tours/finalize", finalize_tours, methods=["POST"])
