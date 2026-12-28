# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class BulletinRow(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/bids/reconcile")
async def reconcile_bids(request: Request, req: BulletinRow):
    paragraph = req.payload
    data = ' '.join(str(paragraph).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    summary_group = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(summary_group, media_type='application/octet-stream')
