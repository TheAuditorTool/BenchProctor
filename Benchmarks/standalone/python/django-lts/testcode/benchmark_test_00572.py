# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

class RestoreVisits(View):
    def post(self, request):
        slot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = bytes.fromhex(slot).decode('utf-8', 'ignore')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(data))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
