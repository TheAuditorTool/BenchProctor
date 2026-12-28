# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse
import jsonschema


async def publish_proposals(request: Request):
    segment = request.headers.get('user-agent', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = f'{segment!s}'
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
