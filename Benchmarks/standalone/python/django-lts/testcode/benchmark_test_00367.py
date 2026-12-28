# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jwt
from marshmallow import Schema, fields


def track_leads(request):
    requested = request.GET.get('consent', '')
    if requested:
        clause = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + clause + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    page_item = request.POST.get('multipart_field', '')
    page_item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page_item})['value']
    data = ' '.join(str(page_item).split())
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("leads/track", track_leads, name="leads-track"),
]
