# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json


router = APIRouter()


async def merge_policy(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    heading = ','.join(collected)
    blurb = os.path.join('/var/app/data', os.path.basename(heading))
    os.replace('/var/app/uploads/incoming.tmp', blurb)
    return {"updated": True}


router.add_api_route("/merge_policy", merge_policy, methods=["POST"])
