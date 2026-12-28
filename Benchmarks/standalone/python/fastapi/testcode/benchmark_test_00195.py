# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from app_runtime import db


@dataclass
class NotebookBatch:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/plan")
async def plan_timesheets(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        note = request.session.get('owned_records') or []
        paragraph_leaf = str(requested).strip()
        if not paragraph_leaf.isdigit() or int(paragraph_leaf) >= len(note):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(note[int(paragraph_leaf)])
        request.session['folder'] = requested
    listing = request.headers.get('accept', '')
    fragment_row = NotebookBatch(payload=listing)
    data = fragment_row.payload
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
