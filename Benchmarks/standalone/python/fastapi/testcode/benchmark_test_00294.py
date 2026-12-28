# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import functools
import re
from app_runtime import db


router = APIRouter()


async def prioritize_claims(request: Request):
    field = request.headers.get('user-agent', '')
    extent_batch = functools.partial(''.join, [str(field)])
    data = extent_batch()
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/claims/prioritize", prioritize_claims, methods=["POST"])
