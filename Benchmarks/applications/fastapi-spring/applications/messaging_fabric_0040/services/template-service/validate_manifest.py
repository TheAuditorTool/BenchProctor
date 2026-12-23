# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/validate_manifest")
async def validate_manifest(request: Request):
    preface = ((await request.form()).getlist('tags') or [''])[0]
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    entries = {'value': preface}
    bulletin = entries.get('value', '')
    with httpx.Client(base_url=str(bulletin), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
