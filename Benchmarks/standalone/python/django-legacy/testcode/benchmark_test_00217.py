# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re


def split_prescriptions(request):
    clause = request.body.decode('utf-8')
    data = f'{clause!s}'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
