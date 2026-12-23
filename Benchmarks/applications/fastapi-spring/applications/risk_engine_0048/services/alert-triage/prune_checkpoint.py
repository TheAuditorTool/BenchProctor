# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json


router = APIRouter()


@router.post("/prune_checkpoint")
async def prune_checkpoint(request: Request):
    memo = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    verdict = memo if memo else 'default'
    os.unlink('/var/app/data/' + str(verdict))
    return {"updated": True}
