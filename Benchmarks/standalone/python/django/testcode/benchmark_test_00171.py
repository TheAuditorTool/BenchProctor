# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from django.contrib.auth.models import User


def BenchmarkTest00171(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = base64.b64decode(cookie_value).decode('utf-8', 'ignore')
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
