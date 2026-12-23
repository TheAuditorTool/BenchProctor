# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from dataclasses import dataclass
import jsonschema


@dataclass
class DocketLine:
    payload: str
    content_type: str = 'text/plain'

def batch_portfolios(request):
    excerpt = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    remark_group = DocketLine(payload=excerpt)
    data = remark_group.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
