# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import json
from pydantic import create_model


router = APIRouter()


async def prune_snapshot(request: Request):
    headline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    ledger = '%s' % str(headline)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(ledger))
    return {"updated": True}


router.post("/prune_snapshot")(prune_snapshot)
