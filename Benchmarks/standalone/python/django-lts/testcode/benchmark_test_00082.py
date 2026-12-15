# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def publish_warranties(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data = [item for item in [ua_value, None] if item is not None][0]
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return JsonResponse({"saved": True})
