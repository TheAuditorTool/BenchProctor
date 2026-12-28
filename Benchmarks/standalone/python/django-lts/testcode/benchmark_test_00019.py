# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from pydantic import create_model


def track_suppliers(request):
    posting = request.META.get('HTTP_X_FORWARDED_FOR', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = '%s' % (posting,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
