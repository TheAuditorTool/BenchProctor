# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


async def verify_digest(request: Request):
    tagline = request.cookies.get('session_token', '')
    bulletin = ' '.join(str(tagline).split())
    fragment = lxml.html.fragment_fromstring(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(bulletin)), create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/verify_digest", verify_digest, methods=["POST"])
