# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from dataclasses import dataclass
import json
from marshmallow import Schema, fields


@dataclass
class BundlePart:
    payload: str
    content_type: str = 'text/plain'

def schedule_stores(request):
    requested = request.GET.get('channel', 'stable')
    notice = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    topic_entry = BundlePart(payload=notice)
    data = topic_entry.payload
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("stores/schedule", schedule_stores, name="stores-schedule"),
]
