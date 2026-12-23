# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def hold_wishlists(request: Request, field: str = Form('')):
    phrase = field
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = RequestPayload(phrase).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
