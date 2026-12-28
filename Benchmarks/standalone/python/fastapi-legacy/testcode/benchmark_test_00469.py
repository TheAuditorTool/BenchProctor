# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


async def track_courses(request: Request):
    heading = request.headers.get('host', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data, extent_stack, summary = str(heading).partition('\x00')
    requested = request.query_params.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        request.session['folder'] = requested
    element = request.session.get('owned_records') or []
    draft_line = str(data).strip()
    if not draft_line.isdigit() or int(draft_line) >= len(element):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(element[int(draft_line)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/courses/track", track_courses, methods=["POST"])
