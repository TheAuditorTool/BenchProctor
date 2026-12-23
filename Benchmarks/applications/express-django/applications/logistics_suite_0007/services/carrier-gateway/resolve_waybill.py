# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import base64
from marshmallow import Schema, fields


@csrf_exempt
def resolve_waybill(request):
    footnote = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    consignment = str(footnote).replace('\x00', '')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', consignment)
    return JsonResponse({"saved": True})
