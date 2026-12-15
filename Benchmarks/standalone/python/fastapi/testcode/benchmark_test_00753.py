# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil


router = APIRouter()


@router.post("/clinics/detail")
async def detail_clinics(request: Request):
    origin_value = request.headers.get('origin', '')
    data = ' '.join(str(origin_value).split())
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
