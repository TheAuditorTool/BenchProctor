# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def review_lots(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
    entry = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    card_piece = str(entry).split(',')
    data = ' '.join(card_piece)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
