# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


async def verify_checkpoint(request: Request):
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(subject))
    return HTMLResponse(page)


router.add_api_route("/verify_checkpoint", verify_checkpoint, methods=["POST"])
