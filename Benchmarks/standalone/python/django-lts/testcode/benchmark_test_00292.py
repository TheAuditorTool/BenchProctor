# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
from marshmallow import Schema, fields


def cancel_donations(request):
    topic = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data, row_panel, subject = str(topic).partition('\x00')
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})
