# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/prune_profile", methods=["POST"])
async def prune_profile(request: Request):
    note = (await request.json()).get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    addendum = '%s' % (note,)
    dossier = html.escape(addendum)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(dossier))
    return HTMLResponse(page)
