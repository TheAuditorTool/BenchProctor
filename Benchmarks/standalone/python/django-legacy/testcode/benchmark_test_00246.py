# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import functools


def show_shipments(request):
    chunk = request.META.get('HTTP_X_FORWARDED_HOST', '')
    strip_entry = functools.partial(''.join, [str(chunk)])
    data = strip_entry()
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
