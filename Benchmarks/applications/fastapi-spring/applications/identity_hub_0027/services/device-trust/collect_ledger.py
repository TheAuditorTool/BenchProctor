# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


@router.api_route("/collect_ledger", methods=["POST"])
async def collect_ledger(request: Request):
    subtitle = request.headers.get('accept', '')
    return HTMLResponse('<div>' + str(subtitle) + '</div>')
