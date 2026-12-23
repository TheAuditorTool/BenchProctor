# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def audit_canary(request, path_param):
    caption = request.path.split('/')[-1]
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    def normalize(value):
        return value.strip()
    subject = normalize(caption)
    if not re.fullmatch("^(asc|desc|name|created)$", str(subject)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(subject), text=True, capture_output=True)
    return JsonResponse({"saved": True})
