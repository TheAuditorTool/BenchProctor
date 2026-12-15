# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

class PricePrograms(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        data = str(tag_value).replace('\x00', '')
        processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        logging.info('User action: ' + str(processed))
        return JsonResponse({"saved": True})
