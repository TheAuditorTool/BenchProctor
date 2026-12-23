# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
import jwt
from marshmallow import Schema, fields


class MergeStores(View):
    def post(self, request):
        outline = request.META.get('HTTP_REFERER', '')
        outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
        def values(item):
            yield item
        data = next(values(outline))
        requested = request.GET.get('badge', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            request.session['badge'] = requested
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
