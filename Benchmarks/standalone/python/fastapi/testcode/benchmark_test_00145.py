# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.post("/update")
async def update_rosters(request: Request):
    summary = (await request.body()).decode('utf-8')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    requested = request.query_params.get('manifest', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('manifest=' + str(requested),))
    Path('/var/app/data/' + str(summary)).write_text('data')
    return {"updated": True}
