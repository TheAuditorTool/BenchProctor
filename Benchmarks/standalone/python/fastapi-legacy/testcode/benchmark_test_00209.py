# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import json
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.api_route("/stores/duplicate", methods=["POST"])
async def duplicate_stores(request: Request):
    listing = request.query_params.get('id', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    try:
        data = json.loads(listing).get('value', listing)
    except (json.JSONDecodeError, AttributeError):
        data = listing
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
