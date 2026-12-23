# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def pin_leases(request: Request):
    part = request.headers.get('referer', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = ' '.join(str(part).split())
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return JSONResponse({'name': str(value)}, status_code=200)
