# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/resolve_message")
async def resolve_message(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    pending = list(str(subtitle).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    bulletin = ','.join(collected)
    os.unlink('/var/app/data/' + str(bulletin))
    return {"updated": True}
