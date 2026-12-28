# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jsonschema
import jwt
from app_runtime import db


def close_terms(request):
    draft = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    data = f'{draft!s}'
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("terms/close", close_terms, name="terms-close"),
]
