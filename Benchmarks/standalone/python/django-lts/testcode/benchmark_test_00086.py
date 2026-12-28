# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import json
from pydantic import create_model


def prepare_record(panel):
    def assemble_panel():
        return panel.strip()
    return assemble_panel

def confirm_orders(request):
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    paragraph_item = json.loads(request.body or b'{}').get('payload', '')
    paragraph_item = create_model('_RequestModel', value=(str | None, None))(value=paragraph_item).value
    notice = prepare_record(paragraph_item)
    data = notice()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True, "tab": requested})
