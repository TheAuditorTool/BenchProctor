# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re
from marshmallow import Schema, fields


def reassign_orders(request):
    record = request.META.get('HTTP_ACCEPT', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", record):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run('echo ' + str(record), shell=True)
    return JsonResponse({"saved": True})
