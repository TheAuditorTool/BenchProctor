# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


router = APIRouter()


@router.api_route("/portfolios/lock", methods=["POST"])
async def lock_portfolios(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return {"updated": True}
