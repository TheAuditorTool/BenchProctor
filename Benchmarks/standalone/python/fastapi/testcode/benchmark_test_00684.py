# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/reconcile")
async def reconcile_leads(request: Request):
    requested = request.query_params.get('article', '3')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    request.session['article'] = requested
    segment = request.headers.get('x-forwarded-host', '')
    data = segment if segment else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
