# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def rotate_profile(request):
    note = request.body.decode('utf-8')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    summary = json.loads(note).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(summary), text=True, capture_output=True)
    return JsonResponse({"saved": True})
