# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import re


router = APIRouter()


@router.post("/render_preview")
async def render_preview(request: Request):
    tagline = (request.headers.getlist('x-tag') or [''])[0]
    byline = re.fullmatch(r'(.*)', str(tagline), re.DOTALL).group(1)
    requests.post("http://editorial-workflow:8080/ReviewEditorial", json={"publishing_payload": str(byline)})
    return {"updated": True}
