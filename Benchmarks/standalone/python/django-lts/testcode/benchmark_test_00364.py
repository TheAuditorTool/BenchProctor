# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import json
from pydantic import create_model


def gather_entry(posting):
    def unfold_page():
        return posting.strip()
    return unfold_page

def plan_fleets(request):
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    title_field = json.loads(request.body or b'{}').get('payload', '')
    title_field = create_model('_RequestModel', value=(str | None, None))(value=title_field).value
    panel = gather_entry(title_field)
    data = panel()
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True, "tab": requested})
