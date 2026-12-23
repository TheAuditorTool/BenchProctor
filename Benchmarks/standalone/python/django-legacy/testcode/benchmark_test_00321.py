# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

class CancelExpenses(View):
    def post(self, request):
        topic = request.body.decode('utf-8')
        cell_lot = {'value': '', 'mode': 'plain'} | {'value': topic}
        data = cell_lot['value']
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
