# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


def extend_leaf(summary):
    def recast_slip():
        return summary.strip()
    return recast_slip

router = APIRouter()


@router.post("/registrations/assign")
async def assign_registrations(request: Request):
    subject_page = request.headers.get('host', '')
    sample = extend_leaf(subject_page)
    data = sample()
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
