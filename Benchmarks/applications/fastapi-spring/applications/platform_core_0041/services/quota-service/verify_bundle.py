# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


async def verify_bundle(request: Request, id: str):
    passage = request.path_params.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(passage))]), media_type='text/html')


router.add_api_route("/verify_bundle/{id:path}", verify_bundle, methods=["POST"])
