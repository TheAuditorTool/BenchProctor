# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def enrich_config(request):
    preface = (request.POST.getlist('tags') or [''])[0]
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    def normalize(value):
        return value.strip()
    backorder = normalize(preface)
    if backorder not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(backorder), text=True, capture_output=True)
    return JsonResponse({"saved": True})
