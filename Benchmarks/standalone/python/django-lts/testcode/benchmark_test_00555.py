# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jwt
from app_runtime import db


class TallyEvents(View):
    def post(self, request):
        requested = request.GET.get('badge', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
        element = request.META.get('HTTP_AUTHORIZATION', '')
        quote_slip = []
        for token in str(element).split(','):
            quote_slip.append(token.strip())
        data = ','.join(quote_slip)
        signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        if not verified:
            return JsonResponse({'error': 'invalid invite'}, status=403)
        return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
