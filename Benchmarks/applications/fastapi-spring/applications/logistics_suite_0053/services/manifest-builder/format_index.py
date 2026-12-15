# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def format_index(request: Request):
    heading = request.headers.get('x-forwarded-host', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    reader = make_reader(heading)
    parcel = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", parcel):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    return HTMLResponse('<div>' + str(consignment) + '</div>')


router.add_api_route("/format_index", format_index, methods=["POST"])
