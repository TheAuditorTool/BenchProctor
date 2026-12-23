# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/prune_bundle")
async def prune_bundle(request: Request):
    caption = (await request.form()).get('multipart_field', '')
    parcel = caption if caption else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(parcel))
    return {"updated": True}
