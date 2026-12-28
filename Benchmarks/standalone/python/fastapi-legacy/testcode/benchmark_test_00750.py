# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def confirm_trainings(request: Request):
    requested = request.query_params.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('audience=' + str(requested),))
    summary = request.cookies.get('session_token', '')
    phrase_piece = list(str(summary).split(','))
    card = []
    while phrase_piece:
        card.append(phrase_piece.pop(0).strip())
    data = ','.join(card)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
