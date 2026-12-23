# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def approve_inspections(request: Request):
    sample = request.headers.get('referer', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = ' '.join(str(sample).split())
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return JSONResponse({'name': str(value)}, status_code=200)
    else:
        return JSONResponse({'error': 'not found'}, status_code=404)
    return {"updated": True}
