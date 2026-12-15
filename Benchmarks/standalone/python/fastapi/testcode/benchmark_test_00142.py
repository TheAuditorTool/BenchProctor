# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def assign_leases(request: Request):
    host_value = request.headers.get('host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = ','.join(map(str.strip, str(host_value).split(',')))
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    return Response(status_code=302, headers={'Location': str(processed)})


router.add_api_route("/leases/assign", assign_leases, methods=["POST"])
