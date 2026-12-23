# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/departments/reassign")
async def reassign_departments(request: Request):
    part = request.headers.get('host', '')
    data = '%s' % str(part)
    slot_piece = json.loads(str(data)).get('profile')
    name = slot_piece['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
