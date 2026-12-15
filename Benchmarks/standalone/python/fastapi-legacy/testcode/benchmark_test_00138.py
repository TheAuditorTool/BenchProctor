# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/pin")
async def pin_seasons(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ','.join(map(str.strip, str(raw_body).split(',')))
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
