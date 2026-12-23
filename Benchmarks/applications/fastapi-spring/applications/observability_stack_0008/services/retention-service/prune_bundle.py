# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


@router.api_route("/prune_bundle", methods=["POST"])
async def prune_bundle(request: Request):
    preface = request.headers.get('x-forwarded-for', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    parts = []
    for token in str(preface).split(','):
        parts.append(token.strip())
    gauge = ','.join(parts)
    gauge = bleach.clean(gauge)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(gauge) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
