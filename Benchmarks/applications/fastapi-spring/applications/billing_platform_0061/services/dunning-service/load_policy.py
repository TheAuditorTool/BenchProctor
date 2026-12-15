# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/load_policy", methods=["POST"])
async def load_policy(request: Request):
    footnote = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    remittance = str(footnote).replace('\x00', '')
    return StreamingResponse(iter(['<div>' + str(remittance) + '</div>']), media_type='text/html')
