# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/listings/detail")
async def detail_listings(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % str(notice)
    note_record = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(note_record)}, status_code=200)
