# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse


router = APIRouter()


async def reserve_refunds(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = '%s' % str(tag_header)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/refunds/reserve", reserve_refunds, methods=["POST"])
