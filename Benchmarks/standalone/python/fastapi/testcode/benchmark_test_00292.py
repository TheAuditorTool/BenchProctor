# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import json


router = APIRouter()


@router.api_route("/shifts/batch", methods=["POST"])
async def batch_shifts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '%s' % str(nested_value)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
