# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def rate_events(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    kind = 'json' if str(tag_header).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_header).strip()
        case _:
            data = str(tag_header)
    parsed = yaml.safe_load(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/events/rate", rate_events, methods=["POST"])
