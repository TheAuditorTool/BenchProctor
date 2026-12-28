# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def rotate_bundle(request):
    passage = request.META.get('HTTP_ACCEPT', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    rendition, _sep, _rest = str(passage).partition('\x00')
    subprocess.run(['echo', rendition], shell=False)
    return JsonResponse({"saved": True})
