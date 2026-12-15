# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
import re
from app_runtime import db


router = APIRouter()


@router.post("/show/{id:path}")
async def show_trainings(request: Request, id: str):
    path_value = id
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
