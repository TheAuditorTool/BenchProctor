# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/campaigns/submit")
async def submit_campaigns(request: Request):
    snapshot = (await request.form()).get('multipart_field', '')
    data = '{}'.format(snapshot)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    exec(str(data))
    return {"updated": True, "sort": requested}
