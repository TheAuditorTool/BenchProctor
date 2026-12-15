# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
import json
from pydantic import create_model


router = APIRouter()


async def publish_digest(request: Request):
    synopsis = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    byline = ' '.join(str(synopsis).split())
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(byline) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/publish_digest", publish_digest, methods=["POST"])
