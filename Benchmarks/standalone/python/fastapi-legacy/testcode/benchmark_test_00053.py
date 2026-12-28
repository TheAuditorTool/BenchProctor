# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import zlib
from fastapi.responses import JSONResponse
import jsonschema


async def close_periods(request: Request):
    element = request.headers.get('referer', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    digest = '%08x' % zlib.crc32(str(element).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
