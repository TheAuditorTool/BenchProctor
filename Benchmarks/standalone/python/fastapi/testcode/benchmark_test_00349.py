# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil


router = APIRouter()


@router.post("/returns/show")
async def show_returns(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
