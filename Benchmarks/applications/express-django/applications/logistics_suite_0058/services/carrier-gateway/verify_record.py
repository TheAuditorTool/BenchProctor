# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def verify_record(request):
    phrase = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    parcel = RequestPayload(phrase).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    requests.head(str(consignment), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
