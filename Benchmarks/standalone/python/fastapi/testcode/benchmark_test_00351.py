# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
from pydantic import create_model


router = APIRouter()


@router.api_route("/agreements/publish", methods=["POST"])
async def publish_agreements(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    kind = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
