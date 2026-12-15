# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def format_summary(request):
    note = request.META.get('HTTP_ACCEPT', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    addendum = note if note else 'default'
    subprocess.Popen('echo ' + str(addendum), shell=True).wait()
    return JsonResponse({"saved": True})
