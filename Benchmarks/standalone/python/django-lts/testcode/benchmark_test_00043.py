# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00043(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    strip_value = lambda v: v.strip()
    data = strip_value(referer_value)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
