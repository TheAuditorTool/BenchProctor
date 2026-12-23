# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache


class NotebookSheet:
    def __init__(self, excerpt):
        self._raw = excerpt
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def lock_projects(request):
    topic_entry = request.POST.get('field', '')
    data = NotebookSheet(topic_entry).value
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
