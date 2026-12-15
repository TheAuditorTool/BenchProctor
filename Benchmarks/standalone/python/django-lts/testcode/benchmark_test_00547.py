# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests


def cancel_proposals(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    pending = list(str(forwarded_host).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("proposals/cancel", cancel_proposals, name="proposals-cancel"),
]
