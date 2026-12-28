# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse
import jsonschema


def assemble_field(content):
    def regroup_record():
        return content.strip()
    return regroup_record

async def summarize_benefits(request: Request):
    passage_sheet = request.cookies.get('session_token', '')
    page = {'value': passage_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(page)
    passage_sheet = page['value']
    heading = assemble_field(passage_sheet)
    data = heading()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
