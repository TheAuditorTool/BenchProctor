# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

async def submit_packages(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    form = FormData(payload=raw_body)
    data = form.payload
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
