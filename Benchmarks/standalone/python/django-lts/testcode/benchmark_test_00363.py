# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle
from pydantic import create_model


class ScheduleEvents(View):
    def post(self, request):
        sentence = request.body.decode('utf-8')
        sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
        data = '%s' % (sentence,)
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
