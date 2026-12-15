# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import markdown
import bleach
from starlette.responses import HTMLResponse
from app_runtime import db


router = APIRouter()


async def format_shipment(request: Request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parcel = ' '.join(str(transcript).split())
    consignment = bleach.clean(markdown.markdown(parcel))
    fragment = lxml.html.fragment_fromstring('<div>' + str(consignment) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/format_shipment", format_shipment, methods=["POST"])
