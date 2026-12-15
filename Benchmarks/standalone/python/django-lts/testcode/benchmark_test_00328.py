# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def pin_carts(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    parts = str(ua_value).split(',')
    data = ' '.join(parts)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
