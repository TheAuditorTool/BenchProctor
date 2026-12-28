# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def load_signature(request: Request):
    memo = request.headers.get('referer', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    strip_value = lambda v: v.strip()
    addendum = strip_value(memo)
    return HTMLResponse('<div>' + str(addendum) + '</div>')


router.add_api_route("/load_signature", load_signature, methods=["POST"])
