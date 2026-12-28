# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import base64
from pydantic import create_model


router = APIRouter()


async def reschedule_menus(request: Request):
    topic = (await request.body()).decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = base64.b64decode(topic).decode('utf-8', 'ignore')
    data = str(data).replace("<script", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/menus/reschedule", reschedule_menus, methods=["POST"])
