# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
import json
from marshmallow import Schema, fields


@csrf_exempt
def attach_asset(request):
    excerpt = json.loads(request.body or b'{}').get("publishing_payload", "")
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    try:
        jsonschema.validate(str(excerpt), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run('echo ' + str(excerpt), shell=True)
    return JsonResponse({"saved": True})
