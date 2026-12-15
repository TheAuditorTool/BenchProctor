# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach


router = APIRouter()


async def batch_suppliers(request: Request):
    user_id = request.query_params.get('id', '')
    if user_id:
        data = user_id
    else:
        data = ''
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/suppliers/batch", batch_suppliers, methods=["POST"])
