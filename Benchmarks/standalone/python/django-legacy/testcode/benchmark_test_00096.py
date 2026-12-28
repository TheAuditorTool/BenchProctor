# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def unlock_milestones(request):
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    row = request.body.decode('utf-8')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = ' '.join(str(row).split())
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
