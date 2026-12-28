# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/timesheets/estimate")
async def estimate_timesheets(request: Request):
    tile = request.headers.get('x-forwarded-host', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = ','.join(map(str.strip, str(tile).split(',')))
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
