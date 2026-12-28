# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db, db_conn


router = APIRouter()


async def resolve_digest(request: Request):
    passage = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    rendition = '%s' % str(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(rendition))
    return {"updated": True}


router.add_api_route("/resolve_digest", resolve_digest, methods=["POST"])
