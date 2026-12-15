# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
from pydantic import BaseModel
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/units/pause")
async def pause_units(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    return StreamingResponse(iter(['<div>' + str(processed) + '</div>']), media_type='text/html')
