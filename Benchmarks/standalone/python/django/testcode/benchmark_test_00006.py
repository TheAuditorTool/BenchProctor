# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def BenchmarkTest00006(request):
    cookie_value = request.COOKIES.get('session_token', '')
    checked_path = os.path.join('/var/app/data', os.path.basename(cookie_value))
    os.unlink(checked_path)
    return JsonResponse({"saved": True})
