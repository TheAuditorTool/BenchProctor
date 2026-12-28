# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import json
from marshmallow import Schema, fields


def tally_benefits(request):
    column = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    data = str(column).replace('\x00', '')
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
