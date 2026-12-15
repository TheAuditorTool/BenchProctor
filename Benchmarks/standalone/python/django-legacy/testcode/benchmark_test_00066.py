# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from pydantic import create_model


def track_shifts(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    parts = []
    for token in str(forwarded_ip).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return JsonResponse({"saved": True})
