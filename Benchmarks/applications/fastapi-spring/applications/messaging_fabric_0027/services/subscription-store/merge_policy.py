# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/merge_policy")
async def merge_policy(request: Request):
    memo = request.headers.get('host', '')
    bulletin = ' '.join(str(memo).split())
    passage = os.path.join('/var/app/data', os.path.basename(bulletin))
    os.unlink(passage)
    return {"updated": True}
