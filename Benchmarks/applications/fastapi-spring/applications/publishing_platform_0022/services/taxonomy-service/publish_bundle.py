# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def publish_bundle(request: Request):
    notice = request.headers.get('host', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    addendum = str(notice)[:1048576]
    parsed = json.loads(addendum)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/publish_bundle")(publish_bundle)
