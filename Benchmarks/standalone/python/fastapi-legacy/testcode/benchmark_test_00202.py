# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import io
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.post("/refunds/close")
async def close_refunds(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    buffer = io.StringIO()
    buffer.write(str(multipart_value))
    data = buffer.getvalue()
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return {"updated": True, "page": page}
