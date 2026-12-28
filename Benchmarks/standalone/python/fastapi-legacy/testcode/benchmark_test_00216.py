# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import create_model


class RosterBatch(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/prioritize")
async def prioritize_contacts(request: Request, req: RosterBatch):
    caption = req.payload
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = str(caption).replace('\x00', '')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(paragraph_slip) <= 32 for paragraph_slip in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(headers={'Refresh': '0; url=' + str(data)})
