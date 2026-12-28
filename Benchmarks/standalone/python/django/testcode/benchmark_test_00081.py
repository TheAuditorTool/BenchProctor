# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import pickle


class NotebookPart:
    def __init__(self, segment):
        self._raw = segment
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def show_shifts(request):
    clause_item = request.COOKIES.get('session_token', '')
    data = NotebookPart(clause_item).value
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("shifts/show", show_shifts, name="shifts-show"),
]
