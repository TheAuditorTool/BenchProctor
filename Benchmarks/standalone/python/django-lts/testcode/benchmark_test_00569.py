# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def reconcile_shifts(request):
    outline = request.META.get('HTTP_USER_AGENT', '')
    caption_item = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(caption_item)
    outline = caption_item['value']
    data = ','.join(map(str.strip, str(outline).split(',')))
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
