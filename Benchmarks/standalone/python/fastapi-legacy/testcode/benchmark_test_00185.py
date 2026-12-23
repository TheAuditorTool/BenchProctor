# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/leases/duplicate")
async def duplicate_leases(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        request.session['parent'] = requested
    excerpt = request.query_params.get('id', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = '%s' % str(excerpt)
    record_id = int(str(data))
    record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
