# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import functools


def reconcile_reviews(request):
    raw_body = request.body.decode('utf-8')
    assemble = functools.partial(''.join, [str(raw_body)])
    data = assemble()
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
