# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def BenchmarkTest00152(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    strip_value = lambda v: v.strip()
    data = strip_value(auth_header)
    db.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
