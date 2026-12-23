# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model
from app_runtime import db


async def show_coupons(request: Request):
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    slot = request.headers.get('x-forwarded-for', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    try:
        data = json.loads(slot).get('value', slot)
    except (json.JSONDecodeError, AttributeError):
        data = slot
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
