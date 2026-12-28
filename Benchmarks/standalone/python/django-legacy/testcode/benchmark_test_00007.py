# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model


class DossierLot:
    def __init__(self, entry):
        self._raw = entry
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def publish_coupons(request):
    content_batch = request.META.get('HTTP_ORIGIN', '')
    content_batch = create_model('_RequestModel', value=(str | None, None))(value=content_batch).value
    data = DossierLot(content_batch).value
    portion = json.loads(str(data))
    outline = portion.get('plan', 'basic')
    return JsonResponse({'plan': str(outline)}, status=200)


urlpatterns = [
    path("coupons/publish", publish_coupons, name="coupons-publish"),
]
