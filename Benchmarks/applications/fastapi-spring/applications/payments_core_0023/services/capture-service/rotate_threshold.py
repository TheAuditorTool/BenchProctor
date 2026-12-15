# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


async def rotate_threshold(request: Request):
    headline = request.headers.get('accept', '')
    return HTMLResponse('<div>' + str(headline) + '</div>')


router.add_api_route("/rotate_threshold", rotate_threshold, methods=["POST"])
