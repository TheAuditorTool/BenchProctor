# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import json


async def tally_carts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    strip_value = lambda v: v.strip()
    data = strip_value(nested_value)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
