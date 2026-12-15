# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


async def fetch_schedule(request: Request):
    citation = (await request.body()).decode('utf-8')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    dunning, _sep, _rest = str(citation).partition('\x00')
    parsed = json.loads(dunning)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/fetch_schedule")(fetch_schedule)
