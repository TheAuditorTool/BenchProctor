# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import base64
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def export_report(request):
    passage = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    reader = make_reader(passage)
    rendition = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return JsonResponse({"saved": True})
