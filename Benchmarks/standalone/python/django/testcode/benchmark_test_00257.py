# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
import jwt
from marshmallow import Schema, fields
import contextvars


layout_extent: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class AssignLessons(View):
    def post(self, request):
        requested = request.GET.get('consent', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            request.session['consent'] = requested
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
        layout_extent.set(nested_value)
        data = layout_extent.get()
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
