# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse


async def publish_plans(request: Request, field: str = Form('')):
    field_value = field
    data = '{}'.format(field_value)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
