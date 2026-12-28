# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_config")
async def reconcile_config(request: Request):
    tagline = request.headers.get('origin', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    assemble = functools.partial(''.join, [str(tagline)])
    persona = assemble()
    requests.head(str(persona), allow_redirects=False, timeout=5)
    return {"updated": True}
