# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import jwt
from app_runtime import db


router = APIRouter()


@router.post("/patients/track")
async def track_patients(request: Request):
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    memo = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_patients',)) or {'value': ''})['value']
    data = '%s' % (memo,)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


@router.post("/patients/track/draft")
async def store_track_patients(request: Request):
    caption_page = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_patients', caption_page))
    return JSONResponse({'saved': True}, status_code=200)
