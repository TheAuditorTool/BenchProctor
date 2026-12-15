# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def build_digest(request):
    headline = request.META.get('HTTP_REFERER', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    heading = RequestPayload(headline).value
    documents = [json.loads(line) for line in str(heading).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
