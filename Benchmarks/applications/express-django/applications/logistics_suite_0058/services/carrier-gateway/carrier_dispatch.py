# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import json
from marshmallow import Schema, fields


@csrf_exempt
def dispatch_carrier(request):
    passage = json.loads(request.body or b'{}').get("shipping_payload", "")
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", passage):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = passage
    subprocess.Popen('echo ' + str(consignment), shell=True).wait()
    return JsonResponse({"saved": True})
