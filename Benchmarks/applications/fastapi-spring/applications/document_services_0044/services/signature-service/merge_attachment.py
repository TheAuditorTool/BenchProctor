# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import markdown
import bleach
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


async def merge_attachment(request: Request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    dossier = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    dossier = bleach.clean(markdown.markdown(dossier))
    content = Markup('<div>' + str(dossier) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/merge_attachment", merge_attachment, methods=["POST"])
