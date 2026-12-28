# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import requests


class ReserveQuotes(View):
    def post(self, request):
        subject = request.GET.get('id', '')
        element_row = {'value': '', 'mode': 'plain'} | {'value': subject}
        data = element_row['value']
        requested = request.GET.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
            request.session['currency'] = requested
        with httpx.Client(verify=False, timeout=10) as excerpt:
            excerpt.get('https://api.pycdn.io/data', params={'q': str(data)})
        return JsonResponse({"saved": True})
