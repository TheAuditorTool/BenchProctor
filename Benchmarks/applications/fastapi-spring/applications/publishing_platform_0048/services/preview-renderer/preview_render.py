# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def render_preview(request: Request):
    phrase = (await request.form()).get('field', '')
    if phrase:
        addendum = phrase
    else:
        addendum = ''
    requests.post("http://editorial-workflow:8080/ReviewEditorial", json={"publishing_payload": str(addendum)})
    return {"updated": True}


router.post("/render_preview")(render_preview)
