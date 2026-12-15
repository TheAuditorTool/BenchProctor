# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/lock")
async def lock_payments(request: Request):
    ua_value = request.headers.get('user-agent', '')
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(ua_value))
    return {"updated": True}
