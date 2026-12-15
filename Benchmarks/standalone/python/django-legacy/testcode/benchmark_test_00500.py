# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import base64
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def review_estimates(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    reader = make_reader(basic_user)
    data = reader()
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return JsonResponse({"saved": True})
