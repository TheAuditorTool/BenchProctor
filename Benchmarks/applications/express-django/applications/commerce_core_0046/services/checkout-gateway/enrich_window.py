# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def enrich_window(request):
    transcript = request.META.get('HTTP_ACCEPT', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    voucher = transcript if transcript else 'default'
    subprocess.Popen(['ls', '-l', '--', voucher], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
