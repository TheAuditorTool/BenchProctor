# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pydantic import BaseModel


class DocketRecord(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/create")
async def create_batches(request: Request, req: DocketRecord):
    listing = req.payload
    data = ' '.join(str(listing).split())
    content_panel = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(content_panel, media_type='application/octet-stream')
