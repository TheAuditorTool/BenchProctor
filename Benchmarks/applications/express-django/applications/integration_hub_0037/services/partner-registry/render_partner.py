# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def render_partner(request):
    heading = request.META.get('HTTP_AUTHORIZATION', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    handshake = RequestPayload(heading).value
    parsed = yaml.safe_load(handshake)
    return JsonResponse({'parsed': str(parsed)}, status=200)
