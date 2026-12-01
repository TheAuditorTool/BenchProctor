# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/load_receipt")
async def load_receipt(request: Request):
    paragraph = getattr((await request.form()).get('upload'), 'filename', '')
    backorder = f'{paragraph!s}'
    requests.get(str(backorder), allow_redirects=False)
    return {"updated": True}
