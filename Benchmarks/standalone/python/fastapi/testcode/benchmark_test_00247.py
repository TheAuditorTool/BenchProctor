# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv


async def unlock_dispatches(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    def values(item):
        yield item
    data = next(values(multipart_value))
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
