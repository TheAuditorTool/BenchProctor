# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


async def archive_receipts(request: Request):
    element = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    data = '{}'.format(element)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
