# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class PinTenants(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
        reader = make_reader(accept_value)
        data = reader()
        page = request.GET.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
        return JsonResponse({"saved": True, "page": page})
