# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def suspend_allocations(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    data = '{}'.format(header_value)
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
