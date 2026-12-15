# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


async def reopen_promotions(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    match {'value': xml_value}:
        case {'value': data}:
            pass
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/promotions/reopen", reopen_promotions, methods=["POST"])
