# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from dataclasses import dataclass
import jsonschema


@dataclass
class BulletinPart:
    payload: str
    content_type: str = 'text/plain'

def merge_itineraries(request):
    subject = request.FILES['upload'].name
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    extent_block = BulletinPart(payload=subject)
    data = extent_block.payload
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
