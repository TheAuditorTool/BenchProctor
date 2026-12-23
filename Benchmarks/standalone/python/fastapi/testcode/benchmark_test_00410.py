# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/pledges/confirm")
async def confirm_pledges(request: Request):
    heading = (await request.body()).decode('utf-8')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = str(heading).replace('\x00', '')
    requested = request.query_params.get('parent', '')
    if requested:
        caption_column = request.session.get('owned_records') or []
        note = str(requested).strip()
        if not note.isdigit() or int(note) >= len(caption_column):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(caption_column[int(note)])
        request.session['parent'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
