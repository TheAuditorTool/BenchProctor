# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse


router = APIRouter()


async def fetch_syndication(request: Request):
    subject = request.query_params.get('id', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    byline = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(byline) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/fetch_syndication")(fetch_syndication)
