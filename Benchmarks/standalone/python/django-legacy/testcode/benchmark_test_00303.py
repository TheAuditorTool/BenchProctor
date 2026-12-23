# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re
from marshmallow import Schema, fields


def price_donations(request):
    segment = request.META.get('HTTP_ACCEPT', '')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", segment):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run('echo ' + str(segment), shell=True)
    return JsonResponse({"saved": True})
