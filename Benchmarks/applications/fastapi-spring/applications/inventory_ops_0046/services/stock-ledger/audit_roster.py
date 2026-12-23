# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach


router = APIRouter()


async def audit_roster(request: Request):
    snippet = request.headers.get('accept', '')
    parts = str(snippet).split(',')
    restock = ' '.join(parts)
    restock = bleach.clean(restock)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(restock) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/audit_roster", audit_roster, methods=["POST"])
