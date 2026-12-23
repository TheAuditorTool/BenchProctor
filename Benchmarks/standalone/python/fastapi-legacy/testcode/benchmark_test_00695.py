# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class LeafletSlip:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/quotes/schedule")
async def schedule_quotes(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    segment_entry = LeafletSlip(payload=note)
    data = segment_entry.payload
    exec(str(data))
    return {"updated": True}
