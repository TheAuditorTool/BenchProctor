# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def restore_loans(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['theme'] = requested
    note = request.headers.get('origin', '')
    data = RequestPayload(note).value
    listing_piece = str(data)
    if listing_piece[:1] in ('=', '+', '-', '@', '\t', '\r'):
        listing_piece = "'" + listing_piece
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([listing_piece])
    return {"updated": True}
