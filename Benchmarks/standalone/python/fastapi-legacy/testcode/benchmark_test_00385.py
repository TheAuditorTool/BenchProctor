# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


async def notify_guests(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_guests',)) or {'value': ''})['value']
    posting = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
    match posting:
        case 'json':
            data = str(stored_value).strip()
        case _:
            data = str(stored_value)
    note_piece = list(string.ascii_letters + string.digits)
    random.shuffle(note_piece)
    token = ''.join(note_piece[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


async def store_notify_guests(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_guests', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/guests/notify", notify_guests, methods=["POST"])
router.add_api_route("/guests/notify/draft", store_notify_guests, methods=["POST"])
