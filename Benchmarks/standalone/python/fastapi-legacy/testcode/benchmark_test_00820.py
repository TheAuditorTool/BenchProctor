# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
from fastapi import Form
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def batch_ratings(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(field_value)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = field_value
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return {"updated": True}
