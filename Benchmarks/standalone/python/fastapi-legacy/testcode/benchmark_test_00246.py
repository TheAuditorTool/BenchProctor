# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/tours/suspend/{id:path}", methods=["POST"])
async def suspend_tours(request: Request, id: str):
    requested = request.query_params.get('tool', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tool=' + str(requested),))
    portion_panel = id
    portion_panel = create_model('_RequestModel', value=(str | None, None))(value=portion_panel).value
    data = ' '.join(str(portion_panel).split())
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
