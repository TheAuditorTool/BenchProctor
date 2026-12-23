# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model


@dataclass
class ChronicleBlock:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def estimate_events(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    summary_group = ChronicleBlock(payload=note)
    data = summary_group.payload
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    exec(str(data))
    return {"updated": True}


router.add_api_route("/events/estimate", estimate_events, methods=["POST"])
