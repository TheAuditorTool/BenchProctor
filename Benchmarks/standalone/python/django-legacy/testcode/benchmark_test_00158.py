# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def batch_warranties(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    match {'value': forwarded_host}:
        case {'value': data}:
            pass
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
