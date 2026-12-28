# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import jsonschema


def reopen_proposals(request):
    slot = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    strip_block = list(str(slot).split(','))
    note = []
    while strip_block:
        note.append(strip_block.pop(0).strip())
    data = ','.join(note)
    requested = request.GET.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True, "view": requested})
