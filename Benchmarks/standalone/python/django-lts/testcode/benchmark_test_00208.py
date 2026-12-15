# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
from pydantic import create_model


class CloseOrders(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
        pending = list(str(host_value).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        requests.get(str(data), allow_redirects=False)
        return JsonResponse({"saved": True})
