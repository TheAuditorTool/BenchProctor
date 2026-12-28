# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


@csrf_exempt
def load_checkpoint(request):
    heading = request.META.get('HTTP_ACCEPT', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    cohort, _sep, _rest = str(heading).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(cohort))
    return JsonResponse({"saved": True})
