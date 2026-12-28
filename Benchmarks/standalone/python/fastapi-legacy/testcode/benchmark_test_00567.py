# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi import Form
from fastapi.responses import JSONResponse


async def reassign_reservations(request: Request, field: str = Form('')):
    sentence = field
    data = '%s' % str(sentence)
    record_block = re.match(r'^[^@]+@([^@]+)$', str(data))
    if record_block is None:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    item = record_block.group(1)
    return JSONResponse({'domain': item}, status_code=200)
