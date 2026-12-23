# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/batches/merge")
async def merge_batches(request: Request):
    section = (request.headers.getlist('x-tag') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    entry_batch = functools.partial(''.join, [str(section)])
    data = entry_batch()
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
