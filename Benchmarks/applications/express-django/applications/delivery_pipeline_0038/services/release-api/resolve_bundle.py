# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def resolve_bundle(request):
    heading = request.META.get('HTTP_ACCEPT', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    transcript = ' '.join(str(heading).split())
    subprocess.run(['echo', transcript], shell=False)
    return JsonResponse({"saved": True})
