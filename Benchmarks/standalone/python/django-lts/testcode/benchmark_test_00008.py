# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv


def publish_carts(request):
    panel = request.body.decode('utf-8')
    data = [item for item in [panel, None] if item is not None][0]
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
