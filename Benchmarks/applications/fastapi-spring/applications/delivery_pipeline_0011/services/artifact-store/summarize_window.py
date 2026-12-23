# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json


router = APIRouter()


@router.post("/summarize_window")
async def summarize_window(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    phrase = '{}'.format(passage)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(phrase))
    return {"updated": True}
