# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class TransferPickups(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        options = {'value': '', 'mode': 'plain'} | {'value': field_value}
        data = options['value']
        processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        logging.info('User action: ' + str(processed))
        return JsonResponse({"saved": True})
