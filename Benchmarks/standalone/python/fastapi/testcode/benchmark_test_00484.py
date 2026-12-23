# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/agreements/cancel")
async def cancel_agreements(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    match {'value': referer_value}:
        case {'value': data}:
            pass
    listing = re.match(r'^[^@]+@([^@]+)$', str(data))
    if listing is None:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    subject_panel = listing.group(1)
    return JSONResponse({'domain': subject_panel}, status_code=200)
