# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


class PauseVenues(View):
    def post(self, request):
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
        with open('/etc/app/keys/issuer.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
