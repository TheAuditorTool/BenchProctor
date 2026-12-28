# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def rate_transfers(request):
    cell = request.body.decode('utf-8')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    data = f'{cell!s}'
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
