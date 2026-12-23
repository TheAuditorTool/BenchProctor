# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import json
import re


@dataclass
class RosterLeaf:
    payload: str
    content_type: str = 'text/plain'
logging.basicConfig(level=logging.INFO)

async def detail_dispatches(request: Request):
    column = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    posting_entry = RosterLeaf(payload=column)
    data = posting_entry.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
