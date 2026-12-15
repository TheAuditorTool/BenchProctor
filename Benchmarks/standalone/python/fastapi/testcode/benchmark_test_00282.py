# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import uuid
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def unlock_trainings(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value).replace('\x00', '')
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/trainings/unlock", unlock_trainings, methods=["POST"])
