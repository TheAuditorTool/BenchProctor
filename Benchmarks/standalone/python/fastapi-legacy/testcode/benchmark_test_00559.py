# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/reassign")
async def reassign_warranties(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    item = (request.headers.getlist('x-tag') or [''])[0]
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    column_block = functools.partial(''.join, [str(item)])
    data = column_block()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "expand": requested}
