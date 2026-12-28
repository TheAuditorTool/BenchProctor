# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/suppliers/reconcile")
async def reconcile_suppliers(request: Request):
    remark = request.headers.get('x-custom-header', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = str(remark).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
