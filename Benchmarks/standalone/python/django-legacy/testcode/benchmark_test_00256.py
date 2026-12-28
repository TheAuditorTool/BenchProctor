# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import json
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def regroup_row(raw):
    def resolve_item():
        return raw.strip()
    return resolve_item

def suspend_itineraries(request):
    row = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    summary_sheet = regroup_row(row)
    data = summary_sheet()
    requested = request.GET.get('badge', '')
    if requested:
        part = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + part + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("itineraries/suspend", suspend_itineraries, name="itineraries-suspend"),
]
