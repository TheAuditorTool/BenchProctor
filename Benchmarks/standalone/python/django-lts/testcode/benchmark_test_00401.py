# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hmac
import os
from dataclasses import dataclass
import jsonschema


@dataclass
class LedgerCard:
    payload: str
    content_type: str = 'text/plain'

def reassign_itineraries(request):
    subject = request.FILES['upload'].name
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    field_sheet = LedgerCard(payload=subject)
    data = field_sheet.payload
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
