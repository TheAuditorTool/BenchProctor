# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache


def BenchmarkTest00150(request):
    field_value = request.POST.get('field', '')
    data = field_value if field_value else 'default'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
