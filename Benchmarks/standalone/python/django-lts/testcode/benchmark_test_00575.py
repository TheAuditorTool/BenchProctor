# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from marshmallow import Schema, fields


def notify_vendors(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([cell])
    return JsonResponse({"saved": True})
