# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from pathlib import Path


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def normalize_window(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    bulletin = RequestPayload(phrase).value
    Path('/var/app/data/' + str(bulletin)).write_text('data')
    return JsonResponse({"saved": True})
