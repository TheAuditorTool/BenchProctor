# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def archive_batch(request: Request):
    note = (await request.body()).decode('utf-8')
    def values(item):
        yield item
    footnote = next(values(note))
    requests.head(str(footnote), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/archive_batch")(archive_batch)
