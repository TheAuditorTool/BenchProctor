# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def rotate_snapshot(request: Request):
    remark = request.headers.get('referer', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", remark):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(remark))
    return {"updated": True}


router.post("/rotate_snapshot")(rotate_snapshot)
