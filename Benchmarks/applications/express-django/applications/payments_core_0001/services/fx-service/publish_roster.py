# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def publish_roster(request):
    phrase = request.META.get('HTTP_ACCEPT', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    subprocess.check_output('ls -l -- ' + str(phrase), shell=True)
    return JsonResponse({"saved": True})
