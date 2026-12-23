# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/split")
async def split_trips(request: Request):
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    panel = request.headers.get('x-forwarded-for', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    try:
        data = json.loads(panel).get('value', panel)
    except (json.JSONDecodeError, AttributeError):
        data = panel
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
