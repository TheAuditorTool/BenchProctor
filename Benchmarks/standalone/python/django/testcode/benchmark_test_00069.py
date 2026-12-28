# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
import os
import jwt
from marshmallow import Schema, fields


class PauseCarts(View):
    def post(self, request):
        requested = request.GET.get('device_token', '')
        if requested:
            panel = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + panel + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            request.session['device_token'] = requested
        notice_tile = request.body.decode('utf-8')
        notice_tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice_tile})['value']
        data = '%s' % (notice_tile,)
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
