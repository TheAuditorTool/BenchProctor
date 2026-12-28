# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db_conn


router = APIRouter()


async def render_profile(request: Request):
    with open('/tmp/data', 'r') as fh:
        remark = fh.read()
    restock = str(remark).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(restock))
    return {"updated": True}


router.add_api_route("/render_profile", render_profile, methods=["POST"])
