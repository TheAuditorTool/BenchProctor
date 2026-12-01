# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import markdown
import bleach


router = APIRouter()


@router.post("/normalize_policy")
async def normalize_policy(request: Request):
    tagline = (await request.json()).get('payload', '')
    if tagline:
        memo = tagline
    else:
        memo = ''
    note = bleach.clean(markdown.markdown(memo))
    return HTMLResponse('<div>' + str(note) + '</div>')
