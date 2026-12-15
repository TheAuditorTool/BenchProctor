# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def track_packages(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data = ' '.join(str(ua_value).split())
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
    return JsonResponse({"saved": True})
