# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from rest_framework import serializers


class TabletStack:
    def __init__(self, section):
        self._raw = section
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reassign_suppliers(request):
    subject_stack = request.POST.get('field', '')
    data = TabletStack(subject_stack).value
    class DocketField(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    heading = DocketField(data={'value': str(data)})
    if not heading.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
