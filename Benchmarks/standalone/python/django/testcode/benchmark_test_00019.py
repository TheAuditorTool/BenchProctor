# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


def activate_shifts(request):
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    block = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    match {'value': block}:
        case {'value': data}:
            pass
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
