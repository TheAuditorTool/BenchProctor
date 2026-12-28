# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/tally")
async def tally_periods(request: Request):
    summary = request.headers.get('authorization', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    piece_group = str(summary).split(',')
    data = ' '.join(piece_group)
    text = Path('/var/app/data').resolve()
    checked_path = (text / data).resolve()
    if text not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
