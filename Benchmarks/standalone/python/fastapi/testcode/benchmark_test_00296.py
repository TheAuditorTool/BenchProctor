# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


def prepare_panel(raw):
    def assemble_line():
        return raw.strip()
    return assemble_line

router = APIRouter()


@router.post("/submit")
async def submit_timesheets(request: Request):
    heading = request.headers.get('accept', '')
    item_leaf = prepare_panel(heading)
    data = item_leaf()
    requested = request.query_params.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
