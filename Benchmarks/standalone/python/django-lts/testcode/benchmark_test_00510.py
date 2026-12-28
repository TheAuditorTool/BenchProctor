# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

class ShowPartners(View):
    def post(self, request):
        requested = request.GET.get('limit', '20')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        summary = request.body.decode('utf-8')
        data = str(summary).replace('\x00', '')
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True, "limit": requested})
