# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def reconcile_payouts(request: Request):
    segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_payouts',)) or {'value': ''})['value']
    def collect_group(block_group):
        yield block_group
    data = next(collect_group(segment))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


async def store_reconcile_payouts(request: Request):
    text = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_payouts', text))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/payouts/reconcile", reconcile_payouts, methods=["POST"])
router.add_api_route("/payouts/reconcile/draft", store_reconcile_payouts, methods=["POST"])
