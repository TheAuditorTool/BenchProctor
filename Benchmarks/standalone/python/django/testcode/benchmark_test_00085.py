# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import base64
from marshmallow import Schema, fields


def detail_listings(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    parts = str(basic_user).split(',')
    data = ' '.join(parts)
    subprocess.check_output(['ls', '-l', '--', data])
    return JsonResponse({"saved": True})
