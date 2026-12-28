# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import functools
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/leases/reassign", methods=["POST"])
async def reassign_leases(request: Request):
    segment = request.headers.get('user-agent', '')
    remark_item = functools.partial(''.join, [str(segment)])
    data = remark_item()
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
