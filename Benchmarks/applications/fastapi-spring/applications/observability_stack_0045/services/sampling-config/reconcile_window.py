# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def reconcile_window(request: Request):
    heading = request.headers.get('authorization', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    cohort = ','.join(parts)
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(cohort))]), media_type='text/html')


router.add_api_route("/reconcile_window", reconcile_window, methods=["POST"])
