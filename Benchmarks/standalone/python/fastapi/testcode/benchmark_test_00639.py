# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from fastapi.responses import JSONResponse
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def reserve_receipts(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_receipts',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


async def store_reserve_receipts(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_receipts', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/receipts/reserve", reserve_receipts, methods=["POST"])
router.add_api_route("/receipts/reserve/draft", store_reserve_receipts, methods=["POST"])
