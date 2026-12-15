# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class ReopenMenus(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        data = ' '.join(str(upload_text).split())
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return JsonResponse({"saved": True})
