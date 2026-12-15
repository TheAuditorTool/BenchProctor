# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit
import re


def cancel_wishlists(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    pending = list(str(accept_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("wishlists/cancel", cancel_wishlists, name="wishlists-cancel"),
]
