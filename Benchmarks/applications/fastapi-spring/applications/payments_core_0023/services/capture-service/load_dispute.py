# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import html
from starlette.responses import HTMLResponse
import json
from pydantic import create_model


router = APIRouter()


async def load_dispute(request: Request):
    headline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    disbursement = ' '.join(str(headline).split())
    ledger = html.escape(disbursement)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(ledger) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/load_dispute", load_dispute, methods=["POST"])
