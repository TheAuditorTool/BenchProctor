# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/tenants/reconcile", methods=["POST"])
async def reconcile_tenants(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    kind = 'json' if str(forwarded_ip).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_ip).strip()
        case _:
            data = str(forwarded_ip)
    count = int(str(data))
    exact = count * 64
    if not 0 <= exact <= 4294967295:
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(exact)
    return JSONResponse({'allocated': len(records)}, status_code=200)
