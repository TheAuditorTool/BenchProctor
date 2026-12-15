# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import base64
from marshmallow import Schema, fields


@csrf_exempt
def publish_ledger(request):
    synopsis = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(synopsis)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    note = handshake
    os.popen('ls -l -- ' + str(note)).read()
    return JsonResponse({"saved": True})
