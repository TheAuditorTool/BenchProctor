# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import json
from marshmallow import Schema, fields


def unlock_segments(request):
    outline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    data = str(outline).replace('\x00', '')
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
