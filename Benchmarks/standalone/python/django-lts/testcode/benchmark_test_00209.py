# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponseRedirect
from marshmallow import Schema, fields


class SettleLeases(View):
    def post(self, request):
        field = request.FILES['upload'].read().decode('utf-8', 'ignore')
        field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
        def compose_slip(passage_item):
            yield passage_item
        data = next(compose_slip(field))
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(column) <= 32 for column in data):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        return HttpResponseRedirect(str(data))
