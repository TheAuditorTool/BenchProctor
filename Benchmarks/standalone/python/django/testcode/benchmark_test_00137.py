# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import jwt
from marshmallow import Schema, fields
from app_runtime import db


def activate_courses(request):
    requested = request.GET.get('badge', '')
    if requested:
        caption = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + caption + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    entry_block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    entry_block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry_block})['value']
    try:
        data = json.loads(entry_block).get('value', entry_block)
    except (json.JSONDecodeError, AttributeError):
        data = entry_block
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
