# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def schedule_articles(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    reader = make_reader(header_value)
    data = reader()
    requested = request.query_params.get('related', '2')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
    request.session['related'] = requested
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(data), [()])
    db_conn.commit()
    return {"updated": True}
