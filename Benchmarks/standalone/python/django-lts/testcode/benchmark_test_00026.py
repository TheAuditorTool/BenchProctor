# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle


class SettlePortfolios(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        data = ' '.join(str(accept_value).split())
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
