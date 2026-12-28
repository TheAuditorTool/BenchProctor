# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
import json
from marshmallow import Schema, fields
from app_runtime import db


def merge_agreements(request):
    sentence = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    def assemble_panel(piece_strip):
        yield piece_strip
    data = next(assemble_panel(sentence))
    requested = request.GET.get('badge', '')
    if requested:
        cell = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + cell + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
