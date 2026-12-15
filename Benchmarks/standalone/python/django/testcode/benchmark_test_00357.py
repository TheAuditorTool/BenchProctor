# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from dataclasses import dataclass
import json
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def track_badges(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    form = FormData(payload=graphql_var)
    data = form.payload
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
