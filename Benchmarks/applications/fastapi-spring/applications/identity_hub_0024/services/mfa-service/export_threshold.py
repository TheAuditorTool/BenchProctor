# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import io
from fastapi.responses import StreamingResponse
import os


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/export_threshold", methods=["POST"])
async def export_threshold(request: Request):
    passage = (await request.json()).get('payload', '')
    form = FormData(payload=passage)
    persona = form.payload
    caption = os.path.join('/var/app/data', os.path.basename(persona))
    stream = io.FileIO(caption)
    return StreamingResponse(stream, media_type='application/octet-stream')
