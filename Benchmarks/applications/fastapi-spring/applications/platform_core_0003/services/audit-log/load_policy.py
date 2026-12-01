# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/load_policy")
async def load_policy(request: Request):
    excerpt = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    if excerpt:
        persona = excerpt
    else:
        persona = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    handshake = persona
    db.execute('SELECT * FROM users ORDER BY ' + str(handshake))
    return {"updated": True}
