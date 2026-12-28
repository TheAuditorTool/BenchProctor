# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/enrich_window")
async def enrich_window(request: Request):
    caption = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    reader = make_reader(caption)
    consignment = reader()
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(consignment)), '</main>'])
    return HTMLResponse(page.getvalue())
