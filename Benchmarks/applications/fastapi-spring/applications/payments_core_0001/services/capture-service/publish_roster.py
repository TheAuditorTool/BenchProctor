# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def publish_roster(request: Request):
    phrase = request.headers.get('x-forwarded-for', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    reader = make_reader(phrase)
    remittance = reader()
    remittance = bleach.clean(remittance)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(remittance) + '</div>')


router.add_api_route("/publish_roster", publish_roster, methods=["POST"])
