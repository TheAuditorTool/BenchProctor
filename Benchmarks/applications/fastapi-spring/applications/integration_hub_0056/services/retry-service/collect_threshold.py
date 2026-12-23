# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def collect_threshold(request: Request):
    blurb = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    parsed = json.loads(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/collect_threshold")(collect_threshold)
