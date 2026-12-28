# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re
from pydantic import Field, ValidationError, create_model
from app_runtime import db


async def plan_batches(request: Request):
    chunk = request.headers.get('authorization', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = re.fullmatch(r'(.*)', str(chunk), re.DOTALL).group(1)
    requested = request.query_params.get('offset', '0')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(requested))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('offset=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
