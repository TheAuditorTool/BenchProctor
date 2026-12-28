# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import urllib.parse


class DossierStack:
    def __init__(self, piece):
        self._raw = piece
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def resume_tours(request):
    fragment_entry = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = DossierStack(fragment_entry).value
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
