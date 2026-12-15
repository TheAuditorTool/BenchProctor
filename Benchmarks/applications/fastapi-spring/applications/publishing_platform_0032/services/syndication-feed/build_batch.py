# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def build_batch(request: Request):
    subject = request.headers.get('user-agent', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    byline = [item for item in [subject, None] if item is not None][0]
    parsed = yaml.safe_load(byline)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/build_batch", build_batch, methods=["POST"])
