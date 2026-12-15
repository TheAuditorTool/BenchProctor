# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def compact_threshold(request):
    summary = request.META.get('HTTP_ACCEPT', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    notice = ' '.join(str(summary).split())
    subprocess.call(['echo', notice], shell=False)
    return JsonResponse({"saved": True})
