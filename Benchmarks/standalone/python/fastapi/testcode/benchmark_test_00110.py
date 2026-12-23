# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import json


class TabletGroup(BaseModel):
    payload: str = ''

async def transfer_pickups(request: Request, req: TabletGroup):
    outline = req.payload
    data = '{}'.format(outline)
    extent_piece = json.loads(data)
    return JSONResponse({'parsed': str(extent_piece)}, status_code=200)
