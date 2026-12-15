# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class SplitKits(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        reader = make_reader(upload_text)
        data = reader()
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        processed = _coerced
        exec(str(processed))
        return JsonResponse({"saved": True})
