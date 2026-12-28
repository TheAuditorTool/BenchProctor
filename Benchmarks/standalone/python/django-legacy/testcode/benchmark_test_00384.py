# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import requests


class ActivateChannels(View):
    def post(self, request):
        requested = request.GET.get('quote', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        title_record = request.META.get('HTTP_USER_AGENT', '')
        data = ' '.join(str(title_record).split())
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return JsonResponse({"saved": True, "quote": requested})
