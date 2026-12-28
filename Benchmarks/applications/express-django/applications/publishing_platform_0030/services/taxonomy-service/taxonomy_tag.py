# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def tag_taxonomy(request):
    citation = json.loads(request.body or b'{}').get("publishing_payload", "")
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(citation))
    return JsonResponse({"saved": True})
