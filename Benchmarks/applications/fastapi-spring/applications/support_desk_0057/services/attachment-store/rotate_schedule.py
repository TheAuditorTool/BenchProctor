# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/rotate_schedule")
async def rotate_schedule(request: Request):
    note = request.headers.get('authorization', '')
    grievance = '%s' % str(note)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', grievance)
    return {"updated": True}
