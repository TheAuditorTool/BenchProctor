# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jwt
from app_runtime import db


def duplicate_products(request):
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    slot = request.META.get('HTTP_AUTHORIZATION', '')
    portion_record = []
    for token in str(slot).split(','):
        portion_record.append(token.strip())
    data = ','.join(portion_record)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
