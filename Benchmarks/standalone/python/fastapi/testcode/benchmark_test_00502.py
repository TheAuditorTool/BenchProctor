# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/guests/schedule")
async def schedule_guests(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    reader = make_reader(header_value)
    data = reader()
    requested = request.query_params.get('related', '2')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
    request.session['related'] = requested
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
