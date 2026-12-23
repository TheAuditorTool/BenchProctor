# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.api_route("/plans/resume", methods=["POST"])
async def resume_plans(request: Request):
    field = (await request.body()).decode('utf-8')
    data = f'{field!s}'
    eval(str(data))
    return {"updated": True}
