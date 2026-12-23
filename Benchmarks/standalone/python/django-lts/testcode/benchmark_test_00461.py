# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

class RateVouchers(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        data = [part for part in [xml_value, None] if part is not None][0]
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
