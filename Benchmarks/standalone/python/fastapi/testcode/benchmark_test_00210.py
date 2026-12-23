# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/teams/update", methods=["POST"])
async def update_teams(request: Request):
    posting = request.headers.get('referer', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = '{}'.format(posting)
    requested = request.query_params.get('cover', 'index.html')
    fragment_column = Path('/var/app/data').resolve()
    checked_path = (fragment_column / requested).resolve()
    if fragment_column not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True, "cover": requested}
