# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
import bleach


router = APIRouter()


@router.api_route("/reconcile_manifest", methods=["POST"])
async def reconcile_manifest(request: Request):
    phrase = request.headers.get('accept', '')
    parcel = '%s' % str(phrase)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(parcel) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
