# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/show")
async def show_tenants(request: Request):
    paragraph = (await request.form()).get('multipart_field', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = ','.join(map(str.strip, str(paragraph).split(',')))
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
