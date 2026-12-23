# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def compact_profile(request: Request):
    tagline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    bulletin = f'{tagline!s}'
    documents = [json.loads(line) for line in str(bulletin).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/compact_profile", compact_profile, methods=["POST"])
