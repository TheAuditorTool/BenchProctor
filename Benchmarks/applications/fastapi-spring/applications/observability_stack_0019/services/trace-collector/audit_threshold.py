# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def audit_threshold(request: Request):
    heading = (await request.body()).decode('utf-8')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    cohort = base64.b64decode(heading).decode('utf-8', 'ignore')
    cohort = bleach.clean(cohort)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(cohort) + '</div>')


router.post("/audit_threshold")(audit_threshold)
