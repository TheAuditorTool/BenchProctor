# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/fulfillments/transfer")
async def transfer_fulfillments(request: Request):
    requested = request.query_params.get('view', 'default')
    note = ((await request.form()).getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    subject_sheet = str(note).split(',')
    data = ' '.join(subject_sheet)
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
