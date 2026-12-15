# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
from marshmallow import Schema, fields


def summarize_donations(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data = '%s' % str(basic_user)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
