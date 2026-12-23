# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def fetch_threshold(request: Request):
    caption = (await request.form()).get('field', '')
    reader = make_reader(caption)
    subject = reader()
    fragment = lxml.html.fragment_fromstring('<div>' + str(subject) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/fetch_threshold", fetch_threshold, methods=["POST"])
