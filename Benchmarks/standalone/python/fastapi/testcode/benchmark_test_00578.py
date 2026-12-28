# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/milestones/resume", methods=["POST"])
async def resume_milestones(request: Request):
    notice = request.headers.get('x-forwarded-for', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = f'{notice!s}'
    requested = request.query_params.get('folder', '')
    if requested:
        entry_batch = request.session.get('owned_records') or []
        block = str(requested).strip()
        if not block.isdigit() or int(block) >= len(entry_batch):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(entry_batch[int(block)])
        request.session['folder'] = requested
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
