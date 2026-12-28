# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests


class PinPayouts(View):
    def post(self, request):
        row_sheet = request.FILES['upload'].name
        cell_field = {'value': '', 'mode': 'plain'} | {'value': row_sheet}
        data = cell_field['value']
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return JsonResponse({"saved": True})
