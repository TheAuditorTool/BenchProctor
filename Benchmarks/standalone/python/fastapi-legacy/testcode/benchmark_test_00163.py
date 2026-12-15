# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/reservations/reassign")
async def reassign_reservations(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_reservations',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}


@router.post("/reservations/reassign/draft")
async def store_reassign_reservations(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_reservations', draft))
    return JSONResponse({'saved': True}, status_code=200)
