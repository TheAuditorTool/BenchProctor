# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class BinderCard(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/benefits/update", methods=["POST"])
async def update_benefits(request: Request, req: BinderCard):
    column = req.payload
    def restate_extent(item):
        yield item
    data = next(restate_extent(column))
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)
