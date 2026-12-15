# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def format_snapshot(request, path_param):
    transcript = request.path.split('/')[-1]
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    persona = transcript if transcript else 'default'
    subprocess.run(['echo', persona], shell=False)
    return JsonResponse({"saved": True})
