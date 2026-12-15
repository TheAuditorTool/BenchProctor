# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import HTTPException
from fastapi.responses import JSONResponse
import jsonschema


async def tally_campaigns(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = '{}'.format(forwarded_host)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    raise HTTPException(status_code=303, headers={'Location': str(processed)})
