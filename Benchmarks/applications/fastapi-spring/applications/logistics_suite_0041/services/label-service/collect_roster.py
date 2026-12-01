# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re


router = APIRouter()


@router.post("/collect_roster")
async def collect_roster(request: Request):
    passage = (await request.form()).get('multipart_field', '')
    parcel = f'{passage!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    with open('/var/app/data/' + str(consignment), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
