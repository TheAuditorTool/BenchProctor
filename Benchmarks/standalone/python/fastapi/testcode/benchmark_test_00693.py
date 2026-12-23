# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


async def pin_milestones(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    fragment = request.headers.get('host', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    if fragment:
        data = fragment
    else:
        data = ''
    detail_column = request.session.get('owned_records') or []
    detail = str(data).strip()
    if not detail.isdigit() or int(detail) >= len(detail_column):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(detail_column[int(detail)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/milestones/pin", pin_milestones, methods=["POST"])
