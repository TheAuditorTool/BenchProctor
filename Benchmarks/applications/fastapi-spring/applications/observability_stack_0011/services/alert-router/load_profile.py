# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import html


router = APIRouter()


@router.post("/load_profile")
async def load_profile(request: Request):
    caption = (await request.body()).decode('utf-8')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    gauge = ','.join(parts)
    cohort = html.escape(gauge)
    return HTMLResponse('<div>' + str(cohort) + '</div>')
