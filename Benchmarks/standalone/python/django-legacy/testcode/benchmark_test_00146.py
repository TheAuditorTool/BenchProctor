# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from marshmallow import Schema, fields


def detail_memberships(request):
    piece = request.META.get('HTTP_X_FORWARDED_HOST', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = '{}'.format(piece)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("memberships/detail", detail_memberships, name="memberships-detail"),
]
