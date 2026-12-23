# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/list")
async def list_segments(request: Request):
    passage = request.headers.get('host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    topic_page = {'value': '', 'mode': 'plain'} | {'value': passage}
    data = topic_page['value']
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
