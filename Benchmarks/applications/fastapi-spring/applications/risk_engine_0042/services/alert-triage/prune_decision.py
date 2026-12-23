# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def prune_decision(request: Request):
    notice = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = str(notice).split(',')
    verdict = ' '.join(parts)
    verdict = bleach.clean(verdict)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(verdict) + '</div>')


router.add_api_route("/prune_decision", prune_decision, methods=["POST"])
