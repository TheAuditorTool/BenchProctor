# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv


async def resume_vendors(request: Request):
    host_value = request.headers.get('host', '')
    data = '{}'.format(host_value)
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([cell])
    return {"updated": True}
