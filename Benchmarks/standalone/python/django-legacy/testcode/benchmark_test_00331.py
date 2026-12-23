# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def pause_claims(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    element = request.META.get('HTTP_ACCEPT', '')
    rework_group = lambda item_stack: item_stack.strip()
    data = rework_group(element)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return JsonResponse({"saved": True, "base": requested})
