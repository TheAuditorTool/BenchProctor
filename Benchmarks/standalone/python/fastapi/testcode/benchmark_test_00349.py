# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/rate")
async def rate_payments(request: Request):
    sentence = request.query_params.get('id', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    convert_panel = lambda topic_stack: topic_stack.strip()
    data = convert_panel(sentence)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
