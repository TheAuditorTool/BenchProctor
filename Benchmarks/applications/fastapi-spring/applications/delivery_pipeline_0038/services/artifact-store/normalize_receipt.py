# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def normalize_receipt(request: Request):
    heading = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    def values(item):
        yield item
    transcript = next(values(heading))
    requests.head(str(transcript), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/normalize_receipt")(normalize_receipt)
