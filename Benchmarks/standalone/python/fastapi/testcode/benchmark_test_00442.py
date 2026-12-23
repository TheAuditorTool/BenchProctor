# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/proposals/merge", methods=["POST"])
async def merge_proposals(request: Request):
    topic = ((await request.form()).getlist('tags') or [''])[0]
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    def present_part(tile_batch):
        return tile_batch.strip()
    data = present_part(topic)
    remark = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=remark))
