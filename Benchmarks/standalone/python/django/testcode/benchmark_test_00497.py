# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import re
import jsonschema


def confirm_invoices(request):
    snapshot = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    sample_strip = list(str(snapshot).split(','))
    note = []
    while sample_strip:
        note.append(sample_strip.pop(0).strip())
    data = ','.join(note)
    requested = request.GET.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True, "view": requested})


urlpatterns = [
    path("invoices/confirm", confirm_invoices, name="invoices-confirm"),
]
