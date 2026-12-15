# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse


async def reopen_carriers(request: Request):
    host_value = request.headers.get('host', '')
    data = ','.join(map(str.strip, str(host_value).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    return Response(content='name,status\r\n' + str(processed) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
