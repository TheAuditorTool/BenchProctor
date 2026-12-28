# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


class SplitAgreements(View):
    def post(self, request):
        page_part = request.POST.get('multipart_field', '')
        page_part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page_part})['value']
        data = ' '.join(str(page_part).split())
        with open('/etc/app/keys/issuer.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
