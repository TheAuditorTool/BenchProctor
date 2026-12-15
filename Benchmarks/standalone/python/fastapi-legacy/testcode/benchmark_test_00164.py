# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


async def hold_batches(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = str(header_value).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
