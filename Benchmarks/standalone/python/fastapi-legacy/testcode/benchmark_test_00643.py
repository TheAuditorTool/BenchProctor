# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.api_route("/rewards/price", methods=["POST"])
async def price_rewards(request: Request):
    draft = (request.headers.getlist('x-tag') or [''])[0]
    def derive_entry(text_part):
        return text_part.strip()
    data = derive_entry(draft)
    page = io.StringIO()
    page.writelines(['<main>', Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)), '</main>'])
    return HTMLResponse(page.getvalue())
