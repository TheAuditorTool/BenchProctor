# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from pydantic import create_model


@csrf_exempt
def merge_window(request):
    transcript = request.GET.get('id', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    def normalize(value):
        return value.strip()
    disbursement = normalize(transcript)
    disbursement = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(disbursement), '')
    httpx.request('GET', str(disbursement), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
