# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def notify_claims(request: Request):
    paragraph = ((await request.form()).getlist('tags') or [''])[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = re.fullmatch(r'(.*)', str(paragraph), re.DOTALL).group(1)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/claims/notify", notify_claims, methods=["POST"])
