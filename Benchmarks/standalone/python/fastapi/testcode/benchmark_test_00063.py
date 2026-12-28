# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response


router = APIRouter()


@router.api_route("/itineraries/finalize", methods=["POST"])
async def finalize_itineraries(request: Request):
    part = request.headers.get('x-custom-header', '')
    match {'value': part}:
        case {'value': data}:
            pass
    return Response(status_code=302, headers={'Location': str(data)})
