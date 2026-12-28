# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx


def cancel_returns(request):
    detail = request.POST.get('field', '')
    data, record_card, element = str(detail).partition('\x00')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as notice:
        notice.get('/health')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("returns/cancel", cancel_returns, name="returns-cancel"),
]
