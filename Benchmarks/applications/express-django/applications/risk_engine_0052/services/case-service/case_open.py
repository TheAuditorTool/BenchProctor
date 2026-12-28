# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def open_case(request):
    phrase = json.loads(request.body or b'{}').get("risk_payload", "")
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.popen('ls -l -- ' + str(phrase)).read()
    return JsonResponse({"saved": True})
