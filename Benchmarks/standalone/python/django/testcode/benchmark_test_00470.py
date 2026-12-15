# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle


class CancelRosters(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        data = str(host_value)[:1048576]
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
