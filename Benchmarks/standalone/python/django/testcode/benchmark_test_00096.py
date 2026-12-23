# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


class CreateRegistrations(View):
    def post(self, request):
        excerpt = request.META.get('HTTP_X_FORWARDED_FOR', '')
        excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
        digest = hashlib.sha256(str(excerpt).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
