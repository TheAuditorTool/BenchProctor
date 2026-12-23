# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


def prepare_group(raw):
    def convert_part():
        return raw.strip()
    return convert_part

async def reassign_shifts(request: Request):
    fragment = request.headers.get('accept', '')
    listing_lot = prepare_group(fragment)
    data = listing_lot()
    requested = request.query_params.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        request.session['parent'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
