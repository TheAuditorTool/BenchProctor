# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.post("/positions/estimate")
async def estimate_positions(request: Request):
    card = request.headers.get('x-custom-header', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    match {'value': card}:
        case {'value': data}:
            pass
    slot_entry = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(slot_entry, media_type='application/octet-stream')
