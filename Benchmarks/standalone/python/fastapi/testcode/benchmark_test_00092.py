# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import create_model


router = APIRouter()


@router.post("/plan")
async def plan_collections(request: Request):
    quote = request.headers.get('authorization', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = re.fullmatch(r'(.*)', str(quote), re.DOTALL).group(1)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(data)
    return {"updated": True}
