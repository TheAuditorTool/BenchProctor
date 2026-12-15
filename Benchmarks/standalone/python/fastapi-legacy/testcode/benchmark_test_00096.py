# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def suspend_expenses(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = ','.join(map(str.strip, str(referer_value).split(',')))
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/expenses/suspend", suspend_expenses, methods=["POST"])
