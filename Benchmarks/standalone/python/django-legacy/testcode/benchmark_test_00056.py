# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00056(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    if ua_value:
        data = ua_value
    else:
        data = ''
    matches = len(User.objects.raw('SELECT * FROM auth_user WHERE id = %s', [data]))
    return JsonResponse({'matches': matches}, status=200)
