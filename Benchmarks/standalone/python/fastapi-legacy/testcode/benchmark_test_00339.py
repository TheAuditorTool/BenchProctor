# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.api_route("/bids/rate", methods=["POST"])
async def rate_bids(request: Request):
    origin_value = request.headers.get('origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    match {'value': origin_value}:
        case {'value': data}:
            pass
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.app.state.active_tenant = str(processed)
    return {"updated": True}
