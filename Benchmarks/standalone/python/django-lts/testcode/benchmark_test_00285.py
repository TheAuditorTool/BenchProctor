# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import json
from pydantic import create_model


def estimate_purchases(request):
    draft = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    extent_field = []
    for clause in str(draft).split(','):
        extent_field.append(clause.strip())
    data = ','.join(extent_field)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
