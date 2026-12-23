# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


async def cancel_prescriptions(request: Request):
    item = request.headers.get('user-agent', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    quote_record = {'value': item}
    data = quote_record.get('value', '')
    requested = request.query_params.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
