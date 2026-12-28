# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import io
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/trainings/duplicate", methods=["POST"])
async def duplicate_trainings(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        heading = request.session.get('owned_records') or []
        portion_strip = str(requested).strip()
        if not portion_strip.isdigit() or int(portion_strip) >= len(heading):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(heading[int(portion_strip)])
        request.session['parent'] = requested
    card = (request.headers.getlist('x-tag') or [''])[0]
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    element = io.StringIO()
    element.write(str(card))
    data = element.getvalue()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
