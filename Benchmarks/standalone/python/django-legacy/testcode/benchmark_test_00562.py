# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def create_orders(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    with open('output.csv', 'a') as fh:
        fh.write(str(host_value) + ',data\n')
    return JsonResponse({"saved": True})
