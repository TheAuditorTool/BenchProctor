# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jwt
from marshmallow import Schema, fields


def reassign_vehicles(request):
    text = request.META.get('HTTP_X_FORWARDED_HOST', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = '%s' % (text,)
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['device_token'] = requested
    subject_lot = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
    heading, block = subject_lot.loads_unsafe(str(data))
    if not heading:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': block.get('email') if isinstance(block, dict) else None}, status=200)
