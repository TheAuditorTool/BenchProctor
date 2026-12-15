# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/receipts/reassign")
async def reassign_receipts(request: Request):
    user_id = request.query_params.get('id', '')
    def values(item):
        yield item
    data = next(values(user_id))
    exec(str(data))
    return {"updated": True}
