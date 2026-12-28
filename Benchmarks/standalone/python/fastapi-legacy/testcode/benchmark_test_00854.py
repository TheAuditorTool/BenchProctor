# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
import markdown
import bleach
from pydantic import create_model
from app_runtime import db


def adapt_block(row):
    def regroup_card():
        return row.strip()
    return regroup_card

router = APIRouter()


async def resume_appointments(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    topic_leaf = adapt_block(auth_header)
    data = topic_leaf()
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/appointments/resume", resume_appointments, methods=["POST"])
