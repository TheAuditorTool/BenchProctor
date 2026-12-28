# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.api_route("/benefits/schedule", methods=["POST"])
async def schedule_benefits(request: Request):
    remark = (await request.body()).decode('utf-8')
    request.session['data'] = str(remark)
    return {"updated": True}
