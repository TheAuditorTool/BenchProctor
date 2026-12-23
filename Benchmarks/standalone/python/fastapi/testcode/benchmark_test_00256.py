# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import html
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/lessons/reconcile", methods=["POST"])
async def reconcile_lessons(request: Request):
    extent = ((await request.form()).getlist('tags') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    def unfold_lot(caption_panel):
        return caption_panel.strip()
    data = unfold_lot(extent)
    data = html.escape(data)
    panel = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=panel))
