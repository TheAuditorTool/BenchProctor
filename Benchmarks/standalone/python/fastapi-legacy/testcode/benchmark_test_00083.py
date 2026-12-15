# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from pydantic import create_model


router = APIRouter()


async def duplicate_positions(request: Request):
    origin_value = request.headers.get('origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    parts = []
    for token in str(origin_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    return Response(status_code=302, headers={'Location': str(data)})


router.add_api_route("/positions/duplicate", duplicate_positions, methods=["POST"])
