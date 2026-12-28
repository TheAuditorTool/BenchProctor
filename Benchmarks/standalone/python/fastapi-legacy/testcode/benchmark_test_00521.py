# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/archive")
async def archive_products(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        element = request.session.get('owned_records') or []
        card_entry = str(requested).strip()
        if not card_entry.isdigit() or int(card_entry) >= len(element):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(element[int(card_entry)])
        request.session['duplicate_of'] = requested
    topic_tile = (await request.form()).get('multipart_field', '')
    topic_tile = create_model('_RequestModel', value=(str | None, None))(value=topic_tile).value
    data = ' '.join(str(topic_tile).split())
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
