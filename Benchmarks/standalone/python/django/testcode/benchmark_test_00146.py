# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00146(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    User.objects.extra(where=["username = '" + str(auth_header) + "'"]).first()
    return JsonResponse({"saved": True})
