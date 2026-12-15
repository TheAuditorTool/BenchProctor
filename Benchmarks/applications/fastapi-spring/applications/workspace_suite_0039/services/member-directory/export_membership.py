# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def export_membership(request: Request):
    headline = request.headers.get('authorization', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    strip_value = lambda v: v.strip()
    heading = strip_value(headline)
    footnote = bleach.clean(heading)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(footnote) + '</div>')


router.add_api_route("/export_membership", export_membership, methods=["POST"])
