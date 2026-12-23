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
def collect_policy(request):
    subtitle = request.FILES['upload'].read().decode('utf-8', 'ignore')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    persona = RequestPayload(subtitle).value
    parsed = json.JSONDecoder().decode(str(persona))
    return JsonResponse({'parsed': str(parsed)}, status=200)
