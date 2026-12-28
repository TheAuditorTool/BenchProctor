# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


@router.post("/lock")
async def lock_drivers(request: Request, field: str = Form('')):
    element = field
    data, sample_record, subject = str(element).partition('\x00')
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
