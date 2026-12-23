# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import json
from marshmallow import Schema, fields


@dataclass
class DossierPart:
    payload: str
    content_type: str = 'text/plain'

def list_prescriptions(request):
    requested = request.GET.get('channel', 'stable')
    strip = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    record_page = DossierPart(payload=strip)
    data = record_page.payload
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
