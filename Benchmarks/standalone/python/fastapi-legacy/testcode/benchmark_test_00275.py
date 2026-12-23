# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/settle")
async def settle_batches(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        caption = request.session.get('owned_records') or []
        sample_unit = str(requested).strip()
        if not sample_unit.isdigit() or int(sample_unit) >= len(caption):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(caption[int(sample_unit)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    panel = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = '{}'.format(panel)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
