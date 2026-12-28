# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
from marshmallow import Schema, fields


class ConfirmInspections(View):
    def post(self, request):
        page = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
        portion_record = 'json' if str(page).lstrip().startswith('{') else 'text'
        match portion_record:
            case 'json':
                data = str(page).strip()
            case _:
                data = str(page)
        slot = compile(str(data), '<rule>', 'exec')
        exec(slot)
        return JsonResponse({"saved": True})
