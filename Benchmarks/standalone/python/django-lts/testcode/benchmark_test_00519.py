# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from dataclasses import dataclass
import re
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def cancel_listings(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    form = FormData(payload=accept_value)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return JsonResponse({"saved": True})
