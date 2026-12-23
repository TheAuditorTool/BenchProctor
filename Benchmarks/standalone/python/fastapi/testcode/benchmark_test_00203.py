# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import base64
from app_runtime import db_conn


router = APIRouter()


async def merge_leads(request: Request):
    element = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    parts = str(element).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True}


router.add_api_route("/leads/merge", merge_leads, methods=["POST"])
