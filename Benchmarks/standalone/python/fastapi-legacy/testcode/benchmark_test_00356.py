# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/packages/review")
async def review_packages(request: Request):
    section = (await request.body()).decode('utf-8')
    if section:
        data = section
    else:
        data = ''
    eval(str(data))
    return {"updated": True}
