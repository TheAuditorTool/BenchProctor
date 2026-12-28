# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv


def pause_appointments(request):
    caption = request.body.decode('utf-8')
    data = f'{caption!s}'
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
