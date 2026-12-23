# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.api_route("/estimates/settle", methods=["POST"])
async def settle_estimates(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    nested_value = 'true' if str(nested_value).lower() in ('true', '1', 'yes', 'on') else 'false'
    exec(str(nested_value))
    return {"updated": True, "ratio": requested}
