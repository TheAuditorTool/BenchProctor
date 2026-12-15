# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import defusedxml.ElementTree
from pydantic import create_model


router = APIRouter()


async def settle_kits(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    match {'value': raw_body}:
        case {'value': data}:
            pass
    defusedxml.ElementTree.fromstring(str(data))
    return {"updated": True}


router.add_api_route("/kits/settle", settle_kits, methods=["POST"])
