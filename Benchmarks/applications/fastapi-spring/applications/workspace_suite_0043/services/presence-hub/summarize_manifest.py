# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from jinja2 import Environment
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def summarize_manifest(request: Request):
    note = ((await request.form()).getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    footnote = ' '.join(str(note).split())
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(footnote))
    return HTMLResponse(page)


router.post("/summarize_manifest")(summarize_manifest)
