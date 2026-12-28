# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import json
import re


router = APIRouter()


async def render_header(request: Request):
    remark = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    restock = str(remark).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(restock), '/var/app/exports/')
    return {"updated": True}


router.add_api_route("/render_header", render_header, methods=["POST"])
