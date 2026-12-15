# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reconcile_categories(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = RequestPayload(cookie_value).value
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
