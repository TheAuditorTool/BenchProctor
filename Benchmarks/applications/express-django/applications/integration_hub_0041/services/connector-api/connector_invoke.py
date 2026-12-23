# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from marshmallow import Schema, fields


@csrf_exempt
def invoke_connector(request):
    wording = json.loads(request.body or b'{}').get("integrations_payload", "")
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    subprocess.run('echo ' + str(wording), shell=True)
    return JsonResponse({"saved": True})
