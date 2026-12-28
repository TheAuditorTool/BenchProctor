# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


async def show_listings(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        summary = request.session.get('owned_records') or []
        passage_page = str(requested).strip()
        if not passage_page.isdigit() or int(passage_page) >= len(summary):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(summary[int(passage_page)])
        request.session['duplicate_of'] = requested
    posting = (await request.form()).get('multipart_field', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = ' '.join(str(posting).split())
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
