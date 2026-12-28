# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


def gather_column(chunk):
    def rework_block():
        return chunk.strip()
    return rework_block

class RescheduleBids(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        quote_column = gather_column(ua_value)
        data = quote_column()
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
