# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


async def detail_tenants(request: Request):
    snapshot = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(snapshot).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/tenants/detail", detail_tenants, methods=["POST"])
