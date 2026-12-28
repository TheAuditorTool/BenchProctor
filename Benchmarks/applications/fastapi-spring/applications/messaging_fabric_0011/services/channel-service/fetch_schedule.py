# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html


router = APIRouter()


async def fetch_schedule(request: Request):
    headline = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(headline).split(',')
    bulletin = ' '.join(parts)
    bulletin = html.escape(bulletin)
    fragment = lxml.html.fragment_fromstring('<div>' + str(bulletin) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/fetch_schedule")(fetch_schedule)
