# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
from marshmallow import Schema, fields


def schedule_bookings(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    parts = []
    for token in str(basic_user).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
