# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


router = APIRouter()


@router.api_route("/agreements/hold", methods=["POST"])
async def hold_agreements(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    data = ','.join(map(str.strip, str(header_value).split(',')))
    return RedirectResponse(url=str(data))
