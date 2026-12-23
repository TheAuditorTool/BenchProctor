# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


router = APIRouter()


async def activate_expenses(request: Request):
    section = (await request.body()).decode('utf-8')
    subject_sheet = []
    for token in str(section).split(','):
        subject_sheet.append(token.strip())
    data = ','.join(subject_sheet)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/expenses/activate", activate_expenses, methods=["POST"])
