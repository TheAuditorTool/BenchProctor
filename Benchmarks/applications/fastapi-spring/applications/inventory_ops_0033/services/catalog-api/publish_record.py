# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/publish_record")
async def publish_record(request: Request):
    citation = getattr((await request.form()).get('doc'), 'filename', '')
    backorder, _sep, _rest = str(citation).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    restock = backorder
    os.unlink('/var/app/data/' + str(restock))
    return {"updated": True}
