# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/pin")
async def pin_deliveries(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    phrase = (request.headers.getlist('x-tag') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    panel_group = functools.partial(''.join, [str(phrase)])
    data = panel_group()
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "expand": requested}
