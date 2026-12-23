# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from dataclasses import dataclass
import jsonschema


@dataclass
class LeafletRecord:
    payload: str
    content_type: str = 'text/plain'

def detail_suppliers(request):
    extent = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    sheet_record = LeafletRecord(payload=extent)
    data = sheet_record.payload
    panel = json.loads(data)
    return JsonResponse({'parsed': str(panel)}, status=200)
