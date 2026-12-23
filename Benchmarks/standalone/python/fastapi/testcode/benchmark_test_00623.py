# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from app_runtime import db


@dataclass
class DocketStrip:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def transfer_bids(request: Request):
    item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_bids',)) or {'value': ''})['value']
    title_entry = DocketStrip(payload=item)
    data = title_entry.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


async def store_transfer_bids(request: Request):
    sentence = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_bids', sentence))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/bids/transfer", transfer_bids, methods=["POST"])
router.add_api_route("/bids/transfer/draft", store_transfer_bids, methods=["POST"])
