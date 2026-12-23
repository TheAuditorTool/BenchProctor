# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def annotate_roster(request):
    subject = request.META.get('HTTP_USER_AGENT', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    if subject:
        arrears = subject
    else:
        arrears = ''
    os.system('echo ' + str(arrears))
    return JsonResponse({"saved": True})
