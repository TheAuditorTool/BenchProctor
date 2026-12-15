# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from marshmallow import Schema, fields


def archive_payments(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    pending = list(str(host_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return JsonResponse({"saved": True})
