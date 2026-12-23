# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/render_index", methods=["POST"])
async def render_index(request: Request):
    summary = (await request.form()).get('field', '')
    pending = list(str(summary).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    addendum = ','.join(collected)
    requests.get(str(addendum), allow_redirects=False)
    return {"updated": True}
