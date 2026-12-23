# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx


def schedule_reviews(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = str(forwarded_host).replace('\x00', '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as detail:
        detail.get('/health')
    return JsonResponse({"saved": True})
