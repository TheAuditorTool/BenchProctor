# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


async def publish_schedule(request: Request):
    headline = (await request.body()).decode('utf-8')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    ledger = '%s' % (headline,)
    httpx.request('GET', str(ledger), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/publish_schedule")(publish_schedule)
