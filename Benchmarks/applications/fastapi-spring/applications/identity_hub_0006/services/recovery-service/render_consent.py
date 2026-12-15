# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/render_consent")
async def render_consent(request: Request):
    excerpt = ((await request.form()).getlist('tags') or [''])[0]
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    persona = '%s' % (excerpt,)
    httpx.request('GET', str(persona), follow_redirects=False, timeout=5)
    return {"updated": True}
