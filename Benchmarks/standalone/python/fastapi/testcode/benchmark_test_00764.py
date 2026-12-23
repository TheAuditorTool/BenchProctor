# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema


async def batch_stores(request: Request):
    summary = request.headers.get('x-custom-header', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    def values(item):
        yield item
    data = next(values(summary))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    eval(str(data))
    return {"updated": True}
