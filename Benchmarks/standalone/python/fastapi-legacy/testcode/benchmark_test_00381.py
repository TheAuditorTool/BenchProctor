# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json


router = APIRouter()


@router.post("/channels/close")
async def close_channels(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '%s' % str(nested_value)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
