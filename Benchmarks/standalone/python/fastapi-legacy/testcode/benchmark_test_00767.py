# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from fastapi.responses import JSONResponse
import functools
import hashlib
from app_runtime import db


router = APIRouter()


@router.api_route("/lots/create/{id:path}", methods=["POST"])
async def create_lots(request: Request, id: str):
    path_value = id
    assemble = functools.partial(''.join, [str(path_value)])
    data = assemble()
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
