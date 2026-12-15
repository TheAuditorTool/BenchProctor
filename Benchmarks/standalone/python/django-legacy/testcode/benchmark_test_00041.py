# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import re
import jsonschema


def rate_memberships(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    pending = list(str(field_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("memberships/rate", rate_memberships, name="memberships-rate"),
]
