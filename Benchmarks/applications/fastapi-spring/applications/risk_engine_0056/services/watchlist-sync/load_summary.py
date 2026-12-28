# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def load_summary(request: Request):
    tagline = request.headers.get('user-agent', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    grievance = str(tagline).replace('\x00', '')
    return HTMLResponse('<div>' + str(grievance) + '</div>')


router.post("/load_summary")(load_summary)
