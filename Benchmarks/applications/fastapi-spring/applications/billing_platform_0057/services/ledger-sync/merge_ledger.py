# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json


router = APIRouter()


@router.post("/merge_ledger")
async def merge_ledger(request: Request):
    caption = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    remittance = str(caption).replace('\x00', '')
    dunning = os.path.join('/var/app/data', os.path.basename(remittance))
    os.unlink(dunning)
    return {"updated": True}
