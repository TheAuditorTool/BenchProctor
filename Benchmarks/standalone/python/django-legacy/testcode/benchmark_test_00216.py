# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


class RestoreDrivers(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = str(field_value)[:1048576]
        defusedxml.ElementTree.fromstring(str(data))
        return JsonResponse({"saved": True})
