# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/load_config")
async def load_config(request: Request):
    citation = request.headers.get('x-custom-header', '')
    remittance = f'{citation!s}'
    requests.get(str(remittance), allow_redirects=False)
    return {"updated": True}
