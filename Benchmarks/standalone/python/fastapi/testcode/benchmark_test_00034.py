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


@router.api_route("/parcels/approve", methods=["POST"])
async def approve_parcels(request: Request):
    note = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_parcels',)) or {'value': ''})['value']
    data = str(note)[:1048576]
    segment_record = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = segment_record.get(str(data), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


@router.api_route("/parcels/approve/draft", methods=["POST"])
async def store_approve_parcels(request: Request):
    sample = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_parcels', sample))
    return JSONResponse({'saved': True}, status_code=200)
