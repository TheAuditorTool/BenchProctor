# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from dataclasses import dataclass
import jsonschema


@dataclass
class GazettePart:
    payload: str
    content_type: str = 'text/plain'

def close_deliveries(request):
    clause = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    column_strip = GazettePart(payload=clause)
    data = column_strip.payload
    caption = str(data)
    if caption[:1] in ('=', '+', '-', '@', '\t', '\r'):
        caption = "'" + caption
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([caption, 'active'])
    return JsonResponse({"saved": True})
