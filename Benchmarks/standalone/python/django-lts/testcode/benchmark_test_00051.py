# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit


def reassign_facilities(request):
    strip = request.META.get('HTTP_USER_AGENT', '')
    data = '%s' % (strip,)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("facilities/reassign", reassign_facilities, name="facilities-reassign"),
]
