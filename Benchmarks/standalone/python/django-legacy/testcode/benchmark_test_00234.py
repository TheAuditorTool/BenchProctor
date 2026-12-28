# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jsonschema
import jwt
from app_runtime import db


def split_purchases(request):
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    piece_slip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    column_panel = {'value': piece_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(column_panel)
    piece_slip = column_panel['value']
    if piece_slip:
        data = piece_slip
    else:
        data = ''
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("purchases/split", split_purchases, name="purchases-split"),
]
