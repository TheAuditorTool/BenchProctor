# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


async def format_policy(request: Request):
    phrase = request.headers.get('origin', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    httpx.request('GET', str(phrase), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/format_policy")(format_policy)
