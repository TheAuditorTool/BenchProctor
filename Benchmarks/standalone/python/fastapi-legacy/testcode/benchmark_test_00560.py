# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import functools


class PamphletPage(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/seasons/list")
async def list_seasons(request: Request, req: PamphletPage):
    caption = req.payload
    element_record = functools.partial(''.join, [str(caption)])
    data = element_record()
    requested = request.query_params.get('parent', '')
    if requested:
        record = request.session.get('owned_records') or []
        entry = str(requested).strip()
        if not entry.isdigit() or int(entry) >= len(record):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(record[int(entry)])
        request.session['parent'] = requested
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
