# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/verify_policy/{id:path}")
async def verify_policy(request: Request, id: str):
    passage = request.path_params.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    strip_value = lambda v: v.strip()
    inquiry = strip_value(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(inquiry))
    return {"updated": True}
