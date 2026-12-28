# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def lock_listings(request: Request):
    text = (await request.body()).decode('utf-8')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    clause_sheet = json.JSONDecoder().decode(str(text))
    return JSONResponse({'parsed': str(clause_sheet)}, status_code=200)


router.add_api_route("/listings/lock", lock_listings, methods=["POST"])
