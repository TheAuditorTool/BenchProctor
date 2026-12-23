# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/split")
async def split_rewards(request: Request):
    posting = request.headers.get('referer', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = '{}'.format(posting)
    requested = request.query_params.get('cover', 'index.html')
    segment_record = Path('/var/app/data').resolve()
    checked_path = (segment_record / requested).resolve()
    if segment_record not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True, "cover": requested}
