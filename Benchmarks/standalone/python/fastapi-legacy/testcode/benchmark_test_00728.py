# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def assign_articles(request: Request):
    content = request.headers.get('authorization', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    memo_line = 'json' if str(content).lstrip().startswith('{') else 'text'
    match memo_line:
        case 'json':
            data = str(content).strip()
        case _:
            data = str(content)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)


router.add_api_route("/articles/assign", assign_articles, methods=["POST"])
