# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
import base64
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def reopen_badges(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    reader = make_reader(basic_user)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    subprocess.check_output('ls -l -- ' + str(processed), shell=True)
    return JsonResponse({"saved": True})
