# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import json
from pydantic import create_model


def restore_forecasts(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", note):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(note), 'active'])
    return JsonResponse({"saved": True})
