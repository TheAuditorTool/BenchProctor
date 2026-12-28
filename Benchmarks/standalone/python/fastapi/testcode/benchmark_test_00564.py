# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/notify")
async def notify_trainings(request: Request):
    record = request.headers.get('referer', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = ' '.join(str(record).split())
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
