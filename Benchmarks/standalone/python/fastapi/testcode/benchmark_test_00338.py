# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def plan_kits(request: Request, req: UserInput):
    json_value = req.payload
    def values(item):
        yield item
    data = next(values(json_value))
    pool = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/kits/plan", plan_kits, methods=["POST"])
