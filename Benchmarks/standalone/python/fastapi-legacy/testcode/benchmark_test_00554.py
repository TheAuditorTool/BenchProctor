# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/leases/plan")
async def plan_leases(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    try:
        nested_value = float(nested_value)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    code = compile(str(nested_value), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "threshold": requested}
