# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json


router = APIRouter()


@router.post("/publish")
async def publish_rosters(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    def normalize(value):
        return value.strip()
    data = normalize(nested_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True}
