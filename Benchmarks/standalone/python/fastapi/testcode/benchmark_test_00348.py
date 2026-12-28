# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import base64
from pydantic import create_model


async def reopen_deliveries(request: Request):
    piece = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    combine_row = lambda item_row: item_row.strip()
    data = combine_row(piece)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
