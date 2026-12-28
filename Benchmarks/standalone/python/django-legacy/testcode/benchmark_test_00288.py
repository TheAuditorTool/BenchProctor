# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model


class PamphletRow:
    def __init__(self, row):
        self._raw = row
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def detail_kits(request):
    record_panel = request.META.get('HTTP_ORIGIN', '')
    record_panel = create_model('_RequestModel', value=(str | None, None))(value=record_panel).value
    data = PamphletRow(record_panel).value
    phrase = json.loads(str(data)) or {}
    excerpt = phrase.get('plan', 'basic')
    return JsonResponse({'plan': str(excerpt)}, status=200)


urlpatterns = [
    path("kits/detail", detail_kits, name="kits-detail"),
]
