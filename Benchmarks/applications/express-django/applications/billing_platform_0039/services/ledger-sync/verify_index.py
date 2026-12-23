# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def verify_index(request, path_param):
    paragraph = request.path.split('/')[-1]
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    reader = make_reader(paragraph)
    arrears = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(arrears)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(arrears), text=True, capture_output=True)
    return JsonResponse({"saved": True})
