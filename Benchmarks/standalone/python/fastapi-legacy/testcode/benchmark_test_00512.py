# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


async def track_lots(request: Request):
    requested = request.query_params.get('product', '1')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    request.session['product'] = requested
    clause = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_lots',)) or {'value': ''})['value']
    parts = str(clause).split(',')
    data = ' '.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


async def store_track_lots(request: Request):
    slot_item = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_lots', slot_item))
    return JSONResponse({'saved': True}, status_code=200)
