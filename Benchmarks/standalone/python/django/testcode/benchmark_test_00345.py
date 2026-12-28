# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse


def duplicate_contacts(request):
    requested = request.GET.get('area', 'orders')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['area'] = requested
    subject = request.META.get('HTTP_X_FORWARDED_HOST', '')
    subject = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subject), '')
    with httpx.Client(base_url=str(subject), follow_redirects=False, timeout=5) as detail_item:
        detail_item.get('/health')
    return JsonResponse({"saved": True})
