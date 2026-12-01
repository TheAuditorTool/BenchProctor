# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def load_batch(request):
    phrase = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    parcel = RequestPayload(phrase).value
    yaml.load(parcel, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
