# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/carts/hold", methods=["POST"])
async def hold_carts(request: Request):
    memo = request.headers.get('x-forwarded-host', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = re.fullmatch(r'(.*)', str(memo), re.DOTALL).group(1)
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return {"updated": True, "verbose": requested}
