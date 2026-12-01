# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/resolve_config")
async def resolve_config(request: Request):
    heading = request.headers.get('user-agent', '')
    addendum = f'{heading!s}'
    requests.get(str(addendum), allow_redirects=False)
    return {"updated": True}
