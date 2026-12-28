# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/cancel")
async def cancel_pickups(request: Request, field: str = Form('')):
    requested = request.query_params.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['visibility'] = requested
    remark = field
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = '%s' % str(remark)
    subject_strip = request.session.get('owned_records') or []
    notice = str(data).strip()
    if not notice.isdigit() or int(notice) >= len(subject_strip):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(subject_strip[int(notice)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
