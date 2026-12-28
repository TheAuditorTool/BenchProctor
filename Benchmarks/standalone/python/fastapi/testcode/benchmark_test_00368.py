# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


async def merge_credits(request: Request):
    tile = request.headers.get('x-forwarded-host', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = ','.join(map(str.strip, str(tile).split(',')))
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
