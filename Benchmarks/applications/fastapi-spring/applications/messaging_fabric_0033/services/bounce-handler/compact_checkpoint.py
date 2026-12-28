# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compact_checkpoint")
async def compact_checkpoint(request: Request):
    headline = (await request.form()).get('field', '')
    bulletin = ','.join(map(str.strip, str(headline).split(',')))
    requests.get(str(bulletin), allow_redirects=False)
    return {"updated": True}
