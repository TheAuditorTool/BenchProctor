# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def format_summary(request):
    memo = request.META.get('HTTP_ACCEPT', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    parts = str(memo).split(',')
    remittance = ' '.join(parts)
    os.popen('ls -l -- ' + str(remittance)).read()
    return JsonResponse({"saved": True})
