# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html
from pydantic import BaseModel
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/tickets/rank", methods=["POST"])
async def rank_tickets(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data, _sep, _rest = str(json_value).partition('\x00')
    processed = html.escape(data)
    return StreamingResponse(iter(['<div>' + str(processed) + '</div>']), media_type='text/html')
