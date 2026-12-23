# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


async def archive_record(request: Request):
    blurb = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    wording = '%s' % str(blurb)
    content = Markup('<div>' + str(wording) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/archive_record", archive_record, methods=["POST"])
