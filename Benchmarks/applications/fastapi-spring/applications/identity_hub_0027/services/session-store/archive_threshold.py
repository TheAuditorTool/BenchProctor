# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/archive_threshold")
async def archive_threshold(request: Request):
    subtitle = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(subtitle).split(',')
    persona = ' '.join(parts)
    os.popen('ls -l -- ' + str(persona)).read()
    return {"updated": True}
