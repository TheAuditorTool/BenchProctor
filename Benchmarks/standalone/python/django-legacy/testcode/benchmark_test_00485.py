# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit


def create_listings(request):
    text = request.GET.get('id', '')
    data = '{}'.format(text)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("listings/create", create_listings, name="listings-create"),
]
