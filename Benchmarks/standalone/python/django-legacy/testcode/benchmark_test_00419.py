# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import os
from marshmallow import Schema, fields


class BatchShipments(View):
    def post(self, request):
        paragraph = request.META.get('HTTP_USER_AGENT', '')
        paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
        remark_field = str(paragraph).split(',')
        data = ' '.join(remark_field)
        digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
