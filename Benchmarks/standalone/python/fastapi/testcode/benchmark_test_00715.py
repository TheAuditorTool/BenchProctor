# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def price_itineraries(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = ' '.join(str(cookie_value).split())
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/itineraries/price", price_itineraries, methods=["POST"])
