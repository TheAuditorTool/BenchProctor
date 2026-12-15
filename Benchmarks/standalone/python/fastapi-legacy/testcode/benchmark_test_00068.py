# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import functools
import jsonschema


async def activate_fulfillments(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    assemble = functools.partial(''.join, [str(xml_value)])
    data = assemble()
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': cell, 'status': 'active'}])
    return {"updated": True}
