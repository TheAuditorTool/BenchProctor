# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/build_roster", methods=["POST"])
async def build_roster(request: Request):
    memo = request.cookies.get('session_token', '')
    reader = make_reader(memo)
    verdict = reader()
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(verdict))]), media_type='text/html')
