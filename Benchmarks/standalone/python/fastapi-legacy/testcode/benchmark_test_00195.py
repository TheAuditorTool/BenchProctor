# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/timesheets/lock")
async def lock_timesheets(request: Request):
    host_value = request.headers.get('host', '')
    data = str(host_value)[:1048576]
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
