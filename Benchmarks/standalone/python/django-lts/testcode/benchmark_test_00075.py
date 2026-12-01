# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00075(request, path_param):
    path_value = path_param
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
