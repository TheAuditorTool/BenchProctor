# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


async def publish_addresses(request: Request):
    slot = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = ','.join(map(str.strip, str(slot).split(',')))
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
