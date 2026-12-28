# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from pydantic import create_model


@csrf_exempt
def audit_config(request):
    note = request.GET.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    def normalize(value):
        return value.strip()
    summary = normalize(note)
    httpx.request('GET', str(summary), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
