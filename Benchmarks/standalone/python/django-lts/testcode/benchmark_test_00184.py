# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml
from pydantic import create_model


class SuspendLots(View):
    def post(self, request):
        sentence = request.META.get('HTTP_AUTHORIZATION', '')
        sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
        yaml.load(sentence, Loader=yaml.UnsafeLoader)
        return JsonResponse({"saved": True})
