# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle


class CreateShipments(View):
    def post(self, request):
        sentence = request.META.get('HTTP_ACCEPT', '')
        data = sentence if sentence else 'default'
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
