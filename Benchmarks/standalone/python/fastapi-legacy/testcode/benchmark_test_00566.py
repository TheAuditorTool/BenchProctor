# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


router = APIRouter()


async def reconcile_estimates(request: Request):
    requested = request.query_params.get('product', '1')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    request.session['product'] = requested
    summary = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_estimates',)) or {'value': ''})['value']
    parts = str(summary).split(',')
    data = ' '.join(parts)
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
    db_conn.commit()
    return {"updated": True}


async def store_reconcile_estimates(request: Request):
    topic_leaf = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_estimates', topic_leaf))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/estimates/reconcile", reconcile_estimates, methods=["POST"])
router.add_api_route("/estimates/reconcile/draft", store_reconcile_estimates, methods=["POST"])
