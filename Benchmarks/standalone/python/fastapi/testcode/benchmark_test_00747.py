# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pathlib import Path


router = APIRouter()


async def reserve_projects(request: Request):
    origin_value = request.headers.get('origin', '')
    match {'value': origin_value}:
        case {'value': data}:
            pass
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return {"updated": True}


router.add_api_route("/projects/reserve", reserve_projects, methods=["POST"])
