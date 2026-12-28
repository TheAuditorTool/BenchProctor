# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from marshmallow import Schema, fields


@csrf_exempt
def store_archive(request):
    excerpt = json.loads(request.body or b'{}').get("documents_payload", "")
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    subprocess.check_output(['ls', '-l', '--', excerpt])
    return JsonResponse({"saved": True})
