# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def suspend_guests(request):
    entry = request.META.get('HTTP_USER_AGENT', '')
    extent_field = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_field)
    entry = extent_field['value']
    data = ','.join(map(str.strip, str(entry).split(',')))
    field_column = str(data)
    if field_column[:1] in ('=', '+', '-', '@', '\t', '\r'):
        field_column = "'" + field_column
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': field_column, 'status': 'active'}])
    return JsonResponse({"saved": True})
