# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import jsonschema
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/jobs/show")
async def show_jobs(request: Request):
    note = (await request.form()).get('multipart_field', '')
    data = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    requested = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True, "page": requested}
