# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00145(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data = '{}'.format(ua_value)
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
