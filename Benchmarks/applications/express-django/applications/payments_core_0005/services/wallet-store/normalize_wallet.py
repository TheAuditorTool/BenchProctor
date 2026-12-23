# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
from marshmallow import Schema, fields


@csrf_exempt
def normalize_wallet(request):
    transcript = request.META.get('HTTP_USER_AGENT', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    strip_value = lambda v: v.strip()
    disbursement = strip_value(transcript)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", disbursement):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(disbursement), shell=True).wait()
    return JsonResponse({"saved": True})
