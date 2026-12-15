# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/branches/batch", methods=["POST"])
async def batch_branches(request: Request):
    host_value = request.headers.get('host', '')
    data = f'{host_value!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    return Response(content='name,status\r\n' + str(processed) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
