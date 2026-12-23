# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


def present_tile(sample):
    def derive_column():
        return sample.strip()
    return derive_column

router = APIRouter()


@router.api_route("/proposals/approve", methods=["POST"])
async def approve_proposals(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_proposals',)) or {'value': ''})['value']
    note_lot = present_tile(stored_value)
    data = note_lot()
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


@router.api_route("/proposals/approve/draft", methods=["POST"])
async def store_approve_proposals(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_proposals', draft))
    return JSONResponse({'saved': True}, status_code=200)
