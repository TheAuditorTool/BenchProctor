# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class FinalizeWarehouses(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        options = {'value': '', 'mode': 'plain'} | {'value': upload_name}
        data = options['value']
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
