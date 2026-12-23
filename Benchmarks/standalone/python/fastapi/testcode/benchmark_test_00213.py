# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/allocations/activate")
async def activate_allocations(request: Request):
    sentence = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    excerpt_entry = list(str(sentence).split(','))
    detail = []
    while excerpt_entry:
        detail.append(excerpt_entry.pop(0).strip())
    data = ','.join(detail)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
