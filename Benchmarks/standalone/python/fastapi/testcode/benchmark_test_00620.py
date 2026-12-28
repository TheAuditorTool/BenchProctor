# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class FolioRow(BaseModel):
    payload: str = ''

async def approve_prescriptions(request: Request, req: FolioRow):
    page = req.payload
    def condense_block(item):
        yield item
    data = next(condense_block(page))
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is None:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)
