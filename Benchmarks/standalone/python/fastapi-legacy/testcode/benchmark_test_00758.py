# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def finalize_leads(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    owned_records = request.session.get('owned_records') or []
    position = str(upload_name).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = str(owned_records[int(position)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
