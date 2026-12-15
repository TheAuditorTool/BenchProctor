# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
logging.basicConfig(level=logging.INFO)

class RestoreDepartments(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        form = FormData(payload=tag_value)
        data = form.payload
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
