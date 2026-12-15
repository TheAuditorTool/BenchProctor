# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/rewards/unlock", methods=["POST"])
async def unlock_rewards(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_rewards',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


@router.api_route("/rewards/unlock/draft", methods=["POST"])
async def store_unlock_rewards(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_rewards', draft))
    return JSONResponse({'saved': True}, status_code=200)
