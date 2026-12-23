# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from pydantic import create_model


def restore_credits(request):
    sample = request.body.decode('utf-8')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    excerpt_record = []
    for text in str(sample).split(','):
        excerpt_record.append(text.strip())
    data = ','.join(excerpt_record)
    record = str(data)
    if record[:1] in ('=', '+', '-', '@', '\t', '\r'):
        record = "'" + record
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([record, 'active'])
    return JsonResponse({"saved": True})
