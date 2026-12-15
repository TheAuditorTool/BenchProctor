# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hmac
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/vendors/create", methods=["POST"])
async def create_vendors(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = '%s' % (referer_value,)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
