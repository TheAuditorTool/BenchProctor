# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import httpx
from pydantic import create_model


async def detail_vehicles(request: Request):
    topic = (request.headers.getlist('x-tag') or [''])[0]
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = f'{topic!s}'
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as posting_batch:
        posting_batch.get('/health')
    return {"updated": True}
