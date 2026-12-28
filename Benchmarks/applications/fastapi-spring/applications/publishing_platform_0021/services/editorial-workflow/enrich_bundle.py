# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/enrich_bundle")
async def enrich_bundle(request: Request):
    preface = request.headers.get('accept', '')
    reader = make_reader(preface)
    byline = reader()
    fragment = lxml.html.fragment_fromstring('<div>' + str(byline) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
