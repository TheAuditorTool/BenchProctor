# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import functools
from app_runtime import db


class LeafletTile(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/itineraries/unlock", methods=["POST"])
async def unlock_itineraries(request: Request, req: LeafletTile):
    sheet_strip = req.payload
    panel = functools.partial(''.join, [str(sheet_strip)])
    data = panel()
    requested = request.query_params.get('parent', '')
    if requested:
        entry = request.session.get('owned_records') or []
        caption = str(requested).strip()
        if not caption.isdigit() or int(caption) >= len(entry):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(entry[int(caption)])
        request.session['parent'] = requested
    record_id = int(str(data))
    record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
