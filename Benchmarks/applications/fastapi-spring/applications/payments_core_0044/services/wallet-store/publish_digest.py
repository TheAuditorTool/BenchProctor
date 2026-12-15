# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/publish_digest")
async def publish_digest(request: Request):
    heading = ((await request.form()).getlist('tags') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    ledger = [item for item in [heading, None] if item is not None][0]
    requests.get(str(ledger), allow_redirects=False)
    return {"updated": True}
