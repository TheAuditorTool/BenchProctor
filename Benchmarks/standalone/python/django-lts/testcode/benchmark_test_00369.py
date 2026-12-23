# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


class PinPrices(View):
    def post(self, request):
        strip = request.POST.get('multipart_field', '')
        strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
        panel_stack = io.StringIO()
        panel_stack.write(str(strip))
        data = panel_stack.getvalue()
        digest = hashlib.sha256(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
