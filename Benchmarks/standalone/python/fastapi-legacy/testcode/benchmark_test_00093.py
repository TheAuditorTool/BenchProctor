# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class RosterItem(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/budgets/notify")
async def notify_budgets(request: Request, req: RosterItem):
    posting = req.payload
    data = str(posting).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
