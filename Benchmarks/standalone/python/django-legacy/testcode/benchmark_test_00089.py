# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class TabletBlock:
    def __init__(self, part):
        self._raw = part
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def extend_tenants(request):
    item_stack = request.body.decode('utf-8')
    item_stack = create_model('_RequestModel', value=(str | None, None))(value=item_stack).value
    data = TabletBlock(item_stack).value
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("tenants/extend", extend_tenants, name="tenants-extend"),
]
