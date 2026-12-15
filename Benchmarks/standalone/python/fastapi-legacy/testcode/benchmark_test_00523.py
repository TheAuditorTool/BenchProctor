# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/periods/tally")
async def tally_periods(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = ','.join(map(str.strip, str(multipart_value).split(',')))
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
