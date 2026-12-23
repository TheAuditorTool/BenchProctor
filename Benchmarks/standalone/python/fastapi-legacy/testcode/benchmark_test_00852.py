# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil


router = APIRouter()


@router.api_route("/lessons/reschedule", methods=["POST"])
async def reschedule_lessons(request: Request):
    fragment = request.headers.get('x-forwarded-host', '')
    data = ','.join(map(str.strip, str(fragment).split(',')))
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
