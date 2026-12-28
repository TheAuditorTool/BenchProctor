# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/milestones/transfer", methods=["POST"])
async def transfer_milestones(request: Request):
    card = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_milestones',)) or {'value': ''})['value']
    compose_item = lambda item_card: item_card.strip()
    data = compose_item(card)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return JSONResponse({'length': len(plaintext)}, status_code=200)


@router.api_route("/milestones/transfer/draft", methods=["POST"])
async def store_transfer_milestones(request: Request):
    posting = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_milestones', posting))
    return JSONResponse({'saved': True}, status_code=200)
