# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from marshmallow import Schema, fields


class LockPackages(View):
    def post(self, request):
        title = request.META.get('HTTP_REFERER', '')
        title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
        match {'value': title}:
            case {'value': data}:
                pass
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
