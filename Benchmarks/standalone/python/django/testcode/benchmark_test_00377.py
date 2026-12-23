# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jwt
from marshmallow import Schema, fields


def activate_stores(request):
    block = request.META.get('HTTP_X_FORWARDED_HOST', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = '%s' % (block,)
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['device_token'] = requested
    caption_record = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    caption, segment = caption_record.loads_unsafe(str(data))
    return JsonResponse({'email': segment.get('email') if isinstance(segment, dict) else None}, status=200)
