# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache


def BenchmarkTest00086(request):
    user_id = request.GET.get('id', '')
    parts = str(user_id).split(',')
    data = ' '.join(parts)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
