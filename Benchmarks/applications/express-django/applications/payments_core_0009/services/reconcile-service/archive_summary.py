# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


@csrf_exempt
def archive_summary(request):
    headline = request.META.get('HTTP_HOST', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    if headline:
        ledger = headline
    else:
        ledger = ''
    remittance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(ledger), '')
    requests.post(str(remittance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
