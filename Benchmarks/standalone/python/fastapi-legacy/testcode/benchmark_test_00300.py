# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import io
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/tours/merge", methods=["POST"])
async def merge_tours(request: Request):
    entry = request.headers.get('user-agent', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    heading_strip = io.StringIO()
    heading_strip.write(str(entry))
    data = heading_strip.getvalue()
    requested = request.query_params.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        request.session['parent'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
