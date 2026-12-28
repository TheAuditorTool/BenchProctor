# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import json
from marshmallow import Schema, fields


class ExtendSurveys(View):
    def post(self, request):
        record = request.POST.get('multipart_field', '')
        record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
        try:
            data = json.loads(record).get('value', record)
        except (json.JSONDecodeError, AttributeError):
            data = record
        digest = hashlib.sha256(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
