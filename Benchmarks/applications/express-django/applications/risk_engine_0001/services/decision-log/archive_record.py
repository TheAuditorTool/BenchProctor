# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


@csrf_exempt
def archive_record(request):
    heading = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        grievance = heading
    else:
        grievance = ''
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
