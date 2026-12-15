# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
import io
import jwt


router = APIRouter()


@router.post("/products/batch")
async def batch_products(request: Request, field: str = Form('')):
    field_value = field
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
