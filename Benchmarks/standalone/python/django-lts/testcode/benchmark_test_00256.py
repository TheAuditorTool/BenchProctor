# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
from marshmallow import Schema, fields


def reopen_subscriptions(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    data = str(header_value).replace('\x00', '')
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
