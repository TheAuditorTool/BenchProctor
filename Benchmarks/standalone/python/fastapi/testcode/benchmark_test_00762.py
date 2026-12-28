# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
import contextvars


profile_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/installments/confirm")
async def confirm_installments(request: Request):
    sentence = (await request.form()).get('multipart_field', '')
    profile_unit.set(sentence)
    data = profile_unit.get()
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['channel'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
