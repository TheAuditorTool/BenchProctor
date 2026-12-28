# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/visits/submit", methods=["POST"])
async def submit_visits(request: Request):
    requested = request.query_params.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('threshold=' + str(requested),))
    section = request.cookies.get('session_token', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    record_block = 'json' if str(section).lstrip().startswith('{') else 'text'
    match record_block:
        case 'json':
            data = str(section).strip()
        case _:
            data = str(section)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
