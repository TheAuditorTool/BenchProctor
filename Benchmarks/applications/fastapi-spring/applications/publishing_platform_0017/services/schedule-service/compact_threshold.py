# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/compact_threshold", methods=["POST"])
async def compact_threshold(request: Request):
    summary = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(summary)
    addendum = reader()
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=addendum))
