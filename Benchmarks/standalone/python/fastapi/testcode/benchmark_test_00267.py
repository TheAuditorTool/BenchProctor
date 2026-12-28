# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/ratings/reassign")
async def reassign_ratings(request: Request, field: str = Form('')):
    field_value = field
    data = ' '.join(str(field_value).split())
    clause = json.loads(str(data)).get('profile')
    name = clause['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
