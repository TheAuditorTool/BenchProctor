# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import base64
from marshmallow import Schema, fields


@csrf_exempt
def resolve_record(request):
    headline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    strip_value = lambda v: v.strip()
    verdict = strip_value(headline)
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(verdict))
    return JsonResponse({"saved": True})
