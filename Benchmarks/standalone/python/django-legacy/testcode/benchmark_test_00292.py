# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import json
import jwt
from pydantic import create_model
from app_runtime import db


def reassign_terms(request):
    strip = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    try:
        data = json.loads(strip).get('value', strip)
    except (json.JSONDecodeError, AttributeError):
        data = strip
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('device_token=' + str(requested),))
    signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
