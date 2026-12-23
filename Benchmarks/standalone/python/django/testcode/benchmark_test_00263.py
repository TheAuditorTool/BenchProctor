# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re


def duplicate_tasks(request):
    slot = request.body.decode('utf-8')
    data = ','.join(map(str.strip, str(slot).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
