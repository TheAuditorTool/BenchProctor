# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/batches/extend")
async def extend_batches(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    fields = {'value': upload_name}
    data = fields.get('value', '')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
