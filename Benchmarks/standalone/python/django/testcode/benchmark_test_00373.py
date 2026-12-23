# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle


class TallyTasks(View):
    def post(self, request):
        heading = request.body.decode('utf-8')
        data = heading if heading else 'default'
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
