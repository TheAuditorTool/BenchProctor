# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jwt
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def extend_teams(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    _request_value.set(header_value)
    data = _request_value.get()
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
