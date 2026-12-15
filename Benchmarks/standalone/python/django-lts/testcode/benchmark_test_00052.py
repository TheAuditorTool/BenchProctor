# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def detail_installments(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(accept_value)
    subprocess.run(['echo', data], shell=False)
    return JsonResponse({"saved": True})
