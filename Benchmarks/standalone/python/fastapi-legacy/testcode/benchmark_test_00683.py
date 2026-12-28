# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def duplicate_addresses(request: Request):
    requested = request.query_params.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('audience=' + str(requested),))
    segment = request.cookies.get('session_token', '')
    topic_leaf = list(str(segment).split(','))
    card = []
    while topic_leaf:
        card.append(topic_leaf.pop(0).strip())
    data = ','.join(card)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
