# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/rate")
async def rate_wishlists(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    fragment = (await request.form()).get('multipart_field', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = str(fragment).replace('\x00', '')
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
