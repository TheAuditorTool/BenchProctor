# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def pause_memberships(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = ' '.join(str(caption).split())
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(cell_entry) <= 32 for cell_entry in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return RedirectResponse(url=str(data))


router.add_api_route("/memberships/pause", pause_memberships, methods=["POST"])
