# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from starlette.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


@router.api_route("/fetch_profile", methods=["POST"])
async def fetch_profile(request: Request):
    excerpt = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    consignment = normalize(excerpt)
    consignment = html.escape(consignment)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(consignment))
    return HTMLResponse(page)
