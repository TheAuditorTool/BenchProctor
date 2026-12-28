# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import jsonschema


async def list_forecasts(request: Request):
    element = request.cookies.get('session_token', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    data = str(element).replace('\x00', '')
    documents = [json.loads(page_strip) for page_strip in str(data).splitlines() if page_strip.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
