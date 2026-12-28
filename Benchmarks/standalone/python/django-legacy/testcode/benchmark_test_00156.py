# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import json
import re
from pydantic import create_model


def list_courses(request):
    record = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = '%s' % (record,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
