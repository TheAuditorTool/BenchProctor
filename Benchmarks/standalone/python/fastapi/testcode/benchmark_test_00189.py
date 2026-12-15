# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/projects/activate")
async def activate_projects(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_projects',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


@router.post("/projects/activate/draft")
async def store_activate_projects(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_projects', draft))
    return JSONResponse({'saved': True}, status_code=200)
