# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re


async def confirm_warranties(request: Request, id: str):
    chunk = id
    data = f'{chunk!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
