# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def estimate_subscriptions(request: Request):
    slot = request.headers.get('referer', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = '%s' % (slot,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/subscriptions/estimate", estimate_subscriptions, methods=["POST"])
