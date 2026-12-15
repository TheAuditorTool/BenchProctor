# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle
from pydantic import create_model


class ConfirmSurveys(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        options = {'value': '', 'mode': 'plain'} | {'value': tag_value}
        data = options['value']
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
