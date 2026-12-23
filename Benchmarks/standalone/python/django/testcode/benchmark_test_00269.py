# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from marshmallow import Schema, fields


def prioritize_warranties(request):
    cell = request.FILES['upload'].read().decode('utf-8', 'ignore')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    data = '{}'.format(cell)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
